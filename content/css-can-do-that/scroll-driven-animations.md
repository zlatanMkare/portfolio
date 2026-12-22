---
title: "Scroll-driven animations without JavaScript"
description: "Tie keyframes directly to scroll progress with animation-timeline — no scroll listeners and no libraries."
date: 2026-12-04
layout: article
tags: ["Animation", "Scroll"]
order: 5
---

A scroll progress bar used to mean a scroll event listener, a bit of arithmetic and a `requestAnimationFrame` loop. CSS can now connect an animation to a scroll container directly. The browser handles the timing, and your JavaScript stays out of the scroll path.

## Two kinds of timeline

There are two scroll-driven timelines worth knowing:

- **`scroll()`** tracks how far a scroll container has been scrolled. It is perfect for progress bars and parallax-style effects.
- **`view()`** tracks an element's position relative to the viewport as it enters, crosses and leaves the scrollport. It is the one to reach for when cards should animate in as you scroll.

Both replace the usual time-based `animation-timeline` with a scroll position. You keep writing ordinary `@keyframes`.

::css-demo
---
title: "A progress bar and scroll reveals, in pure CSS"
hint: "Scroll inside the preview"
height: 430
html: |
  <div class="progress" aria-hidden="true"><span class="bar"></span></div>
  <main class="story">
    <header class="hero">
      <p class="kicker">Scroll-driven CSS</p>
      <h3>Your scroll position becomes the timeline.</h3>
      <p>Keep scrolling inside this preview.</p>
      <span class="down" aria-hidden="true">↓</span>
    </header>
    <section class="panel panel--one">
      <span class="num">01</span>
      <h4>Entry animations</h4>
      <p>Cards rise and settle as they enter the viewport.</p>
    </section>
    <section class="panel panel--two">
      <span class="num">02</span>
      <h4>Progress bars</h4>
      <p>One scaleX transform tracks the whole scroll.</p>
    </section>
    <section class="panel panel--three">
      <span class="num">03</span>
      <h4>No JavaScript</h4>
      <p>The browser links keyframes to scroll position directly.</p>
    </section>
    <footer class="end">
      <h4>That's the whole trick.</h4>
      <p>No scroll listeners, no requestAnimationFrame loop.</p>
    </footer>
  </main>
css: |
  body {
    display: block;
    min-height: 0;
    padding: 0;
    background: #f7f1e8;
  }
  .progress {
    position: sticky;
    top: 0;
    z-index: 5;
    height: 6px;
    background: #eadfd2;
  }
  .bar {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, var(--demo-bright), #f2a65a);
    transform: scaleX(0);
    transform-origin: left;
    animation: grow linear both;
    animation-timeline: scroll(root block);
  }
  .story {
    padding: 0 20px 32px;
  }
  .hero {
    display: grid;
    min-height: 64vh;
    place-content: center;
    gap: 8px;
    text-align: center;
  }
  .kicker {
    color: var(--demo-accent);
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .hero h3 {
    max-width: 16ch;
    font-size: clamp(1.5rem, 1.2rem + 2vw, 2.2rem);
    line-height: 1.05;
    letter-spacing: -0.04em;
  }
  .hero p:not(.kicker) {
    color: var(--demo-muted);
    font-size: .84rem;
  }
  .down {
    display: inline-block;
    margin-top: 6px;
    color: var(--demo-accent);
    animation: bob 1.4s ease-in-out infinite alternate;
  }
  .panel {
    display: grid;
    align-content: end;
    min-height: 72vh;
    margin-bottom: 18px;
    padding: 22px;
    border-radius: 22px;
    color: #fff7ef;
  }
  .panel--one { background: linear-gradient(150deg, #e4572e, #b83c14); }
  .panel--two { background: linear-gradient(150deg, #3c342d, #1b1714); }
  .panel--three { background: linear-gradient(150deg, #d88b67, #a44f2d); }
  .num {
    font-family: ui-monospace, monospace;
    font-size: .72rem;
    letter-spacing: .1em;
    opacity: .75;
  }
  .panel h4,
  .end h4 {
    margin-top: 6px;
    font-size: 1.35rem;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }
  .panel p,
  .end p {
    max-width: 34ch;
    margin-top: 6px;
    font-size: .86rem;
    line-height: 1.5;
    opacity: .82;
  }
  .end {
    display: grid;
    min-height: 58vh;
    place-content: center;
    text-align: center;
  }
  .end p {
    margin-inline: auto;
    color: var(--demo-muted);
  }

  /* Scroll-driven animations */
  .panel,
  .end {
    animation: rise linear both;
    animation-timeline: view();
    animation-range: entry 5% entry 80%;
  }
  @keyframes grow {
    to { transform: scaleX(1); }
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translateY(42px) scale(.96);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }
  @keyframes bob {
    to { transform: translateY(5px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .bar { transform: scaleX(1); }
    .bar, .down, .panel, .end { animation: none; }
  }
---
::

## Reading the timeline

The progress bar uses the scroll timeline:

```css
.bar {
  transform: scaleX(0);
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(root block);
}
```

At scroll position zero the timeline is at `0%`; at the bottom it is at `100%`. The keyframe simply scales the bar from `0` to `1`.

The panels use the view timeline and an explicit range:

```css
.panel {
  animation: rise linear both;
  animation-timeline: view();
  animation-range: entry 5% entry 80%;
}
```

`entry 5%` starts the animation shortly after the panel begins entering the viewport. `entry 80%` finishes it while the panel is still arriving. Because the range ends on `entry`, the last panel does not need to leave the viewport before it becomes visible.

## Keep it progressive

Scroll-driven animations work best as an enhancement:

- **Do not hide content in the base styles.** The panels here are fully visible by default. Opacity and transforms live only inside `@keyframes`, so a browser without `animation-timeline` ignores the animation and shows the content normally.
- **Use `animation-range` to finish early.** Waiting for `cover 100%` can leave the last element in a half-faded state if the page cannot scroll any further.
- **Respect reduced motion.** The demo turns the animations off and shows the finished progress bar when `prefers-reduced-motion: reduce` is set.
- **Avoid scroll-jacking.** This API reacts to real scrolling. Do not try to override the user's scroll position with it.

> **Browser support:** Scroll-driven animations became Baseline newly available in October 2026: Chrome and Edge 115+, Safari 26+ and Firefox 159+. Older browser versions ignore the animation and show the default, fully visible content, so the progressive-enhancement approach above is still worth keeping.
