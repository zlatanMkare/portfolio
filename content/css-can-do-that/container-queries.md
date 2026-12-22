---
title: "Container queries: components that fit their space"
description: "Make a card respond to the column it sits in, not the size of the browser window."
date: 2026-11-29
layout: article
tags: ["Layout", "Responsive"]
order: 6
---

Media queries ask how wide the viewport is. That is useful for page layouts, but a reusable component rarely knows where it will end up. The same card might sit in a wide hero, a narrow sidebar or a three-column grid. Container queries let the component ask a better question: *how much room do I actually have?*

## The idea

First, tell the browser which element is the container. Then write normal-looking rules against that container's width.

```css
.card-shell {
  container: card-shell / inline-size;
}

@container card-shell (min-width: 420px) {
  .card {
    grid-template-columns: 120px 1fr;
  }
}
```

The card starts as a stacked layout. When its **container** — not the screen — becomes wide enough, it switches to a horizontal layout.

::css-demo
---
title: "One card, two layouts"
hint: "Drag the bottom-right corner of the dashed frame to resize the container"
height: 370
html: |
  <div class="stage">
    <div class="shell">
      <article class="card">
        <div class="thumb" aria-hidden="true"><span>CSS</span></div>
        <div class="body">
          <p class="kicker">Field notes</p>
          <h3>Components should adapt to their container.</h3>
          <p class="copy">Resize this frame to see the card switch layouts.</p>
          <div class="meta">
            <span>5 min read</span>
            <span class="extra">· Layout</span>
          </div>
        </div>
      </article>
    </div>
  </div>
css: |
  .stage {
    display: grid;
    width: 100%;
    justify-items: center;
  }
  .shell {
    container: card-shell / inline-size;
    width: min(100%, 520px);
    min-width: 190px;
    max-width: 100%;
    padding: 10px;
    border: 1px dashed #cdbfb0;
    border-radius: 22px;
    background: #f1e8db;
    resize: horizontal;
    overflow: auto;
  }
  .card {
    display: grid;
    gap: 12px;
    padding: 12px;
    border-radius: 16px;
    background: var(--demo-surface);
    box-shadow: 0 12px 28px -22px rgba(27, 22, 18, .5);
  }
  .thumb {
    display: grid;
    height: 92px;
    place-items: center;
    border-radius: 12px;
    background:
      radial-gradient(circle at 25% 20%, #ffd9c7, transparent 55%),
      linear-gradient(135deg, #f0cdb9, #e4572e);
    color: #fff;
    font-family: ui-monospace, monospace;
    font-size: .76rem;
    font-weight: 700;
    letter-spacing: .14em;
  }
  .kicker {
    color: var(--demo-accent);
    font-size: .64rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
  }
  .card h3 {
    margin-top: 4px;
    font-size: 1.02rem;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }
  .copy {
    margin-top: 6px;
    color: var(--demo-muted);
    font-size: .78rem;
    line-height: 1.45;
  }
  .meta {
    display: flex;
    gap: 4px;
    margin-top: 10px;
    color: var(--demo-muted);
    font-size: .68rem;
  }
  .extra {
    display: none;
  }

  /* The container query */
  @container card-shell (min-width: 250px) {
    .card {
      grid-template-columns: 88px minmax(0, 1fr);
      align-items: center;
      gap: 12px;
      padding: 14px;
    }
    .thumb {
      height: 100%;
      min-height: 112px;
    }
    .extra {
      display: inline;
    }
  }
---
::

## What is actually happening

- **`container: card-shell / inline-size`** names the container and opts it into inline-size containment. The browser can now evaluate queries against its content box without needing to know its height.
- **`@container card-shell (min-width: 250px)`** applies its rules only while that container is at least `250px` wide.
- **Mobile-first still applies.** The stacked card is the default. The horizontal layout is layered on when there is room, which makes the fallback for older browsers obvious.

The threshold in this demo is deliberately small so you can trigger it inside the preview. In a real layout you would pick the width where the design actually breaks — usually by dragging the container until the text starts to feel cramped.

## Container query units

Once an element is a container, its descendants can use container-relative units:

```css
.card-title {
  font-size: clamp(1rem, 4cqw + 0.6rem, 1.5rem);
}
```

`cqw`, `cqh`, `cqi` and `cqb` refer to the query container's width, height, inline size and block size. They are handy for fluid type and spacing inside a component, without another breakpoint.

## Why not just use media queries?

Media queries are still the right tool for page-level layout: columns, navigation and spacing between major sections. Container queries solve a different problem: a component should look right wherever it is placed. That makes them a natural fit for design systems, CMS blocks, cards, sidebars and any content that might be rendered in more than one context.

> **Browser support:** Container queries and container query units are part of Baseline and supported in current major browsers. Keep a sensible default layout in place so components remain usable if the query is not applied.
