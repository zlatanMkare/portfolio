---
title: "Smooth animated gradients with @property"
description: "Teach CSS the type of your custom properties so colors and angles can animate instead of jumping."
date: 2026-12-16
layout: article
tags: ["Animation", "Custom properties"]
order: 2
---

Custom properties are one of the best additions to CSS, but by default they are just strings. The browser does not know whether `--angle: 45deg` is a number, a color or a word, so it cannot smoothly animate between two values. The `@property` at-rule fixes that by registering the property's syntax.

## The problem

Consider a gradient whose angle comes from a custom property:

```css
.card {
  --angle: 0deg;
  background: conic-gradient(from var(--angle), #e4572e, #6d4aff, #e4572e);
  animation: spin 4s linear infinite;
}

@keyframes spin {
  to { --angle: 360deg; }
}
```

Without registration, `--angle` is treated as an untyped token stream. The animation flips from `0deg` to `360deg` at the halfway point instead of interpolating, and the gradient snaps between positions.

## Registering the property

`@property` tells the browser what kind of value to expect:

```css
@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
```

There are three parts:

- **`syntax`** describes the allowed value. `"<angle>"` covers `deg`, `rad`, `turn` and `grad`. Other useful types include `"<color>"`, `"<length>"`, `"<percentage>"`, `"<number>"` and `"<integer>"`.
- **`inherits`** says whether children receive the value. Setting it to `false` keeps the animated angle local to the element that owns it.
- **`initial-value`** is the starting value. It is required unless the syntax accepts the universal `*` keyword.

Once registered, `--angle` becomes animatable. The gradient now rotates smoothly because the browser interpolates the angle frame by frame.

::css-demo
---
title: "A gradient border that keeps on turning"
hint: "The conic-gradient angle is animated from 0deg to 360deg"
height: 310
html: |
  <div class="card">
    <div class="card-inner">
      <p class="kicker">CSS @property</p>
      <h3>A border that keeps on turning.</h3>
      <p class="copy">Registering <code>--angle</code> as an <code>&lt;angle&gt;</code> lets the browser interpolate the conic gradient frame by frame.</p>
      <span class="pill">Animating smoothly</span>
    </div>
  </div>
css: |
  @property --angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
  }
  .card {
    width: min(100%, 380px);
    padding: 2px;
    border-radius: 26px;
    background: conic-gradient(from var(--angle), #e4572e, #f2a65a, #6d4aff, #e4572e);
    box-shadow: 0 24px 50px -28px rgba(194, 65, 12, .65);
    animation: spin 4.5s linear infinite;
  }
  .card-inner {
    display: grid;
    gap: 8px;
    padding: 24px;
    border-radius: 24px;
    background: var(--demo-surface);
  }
  .kicker {
    color: var(--demo-accent);
    font-size: .66rem;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .card h3 {
    font-size: 1.4rem;
    line-height: 1.1;
    letter-spacing: -0.035em;
  }
  .copy {
    color: var(--demo-muted);
    font-size: .84rem;
    line-height: 1.55;
  }
  .copy code {
    padding: 1px 5px;
    border-radius: 5px;
    background: #f1e8db;
    color: #1b1612;
    font-family: ui-monospace, monospace;
    font-size: .86em;
  }
  .pill {
    justify-self: start;
    margin-top: 6px;
    padding: 6px 11px;
    border-radius: 999px;
    background: #1b1612;
    color: #fff7ef;
    font-size: .7rem;
    font-weight: 600;
  }
  @keyframes spin {
    to { --angle: 360deg; }
  }
  @media (prefers-reduced-motion: reduce) {
    .card { animation: none; }
  }
---
::

## Why the border needs a wrapper

The demo uses two elements:

- The outer `.card` paints a conic gradient as its background and animates `--angle`.
- The inner `.card-inner` sits on top with a solid surface color, leaving only a `2px` ring of the gradient visible.

This is a common pattern for animated gradient borders because backgrounds cannot be clipped to a border radius *ring* directly without masking. The wrapper plus inner surface works everywhere `@property` works and keeps the content readable.

## Animating colors, too

Angles are only the start. Register a color and you can transition between colors that are normally not interpolatable, such as `transparent` and a hex value:

```css
@property --glow {
  syntax: "<color>";
  inherits: false;
  initial-value: transparent;
}

.button {
  box-shadow: 0 0 0 0 var(--glow);
  transition: --glow .3s ease;
}

.button:hover {
  --glow: #e4572e;
}
```

This unlocks hover glows, gradient color shifts and animated progress rings with far less code than a JavaScript loop.

## A few practical notes

- **Not every custom property should be registered.** Use it when you need type safety, a guaranteed initial value, or interpolation.
- **Animating a custom property that feeds a gradient repaints the element.** For transforms like rotation or scale, the regular `transform` property is usually cheaper. Use `@property` when the gradient itself is the effect.
- **`inherits: false` is usually what you want** for animated values. Otherwise every child inherits a changing value and may do extra work.
- **Fallback is graceful.** If `@property` is unsupported, the property stays untyped and the gradient simply sits at its initial angle. The content is unaffected.

> **Browser support:** `@property` is part of Baseline and supported in current Chrome, Edge, Safari and Firefox. Use it as an enhancement on top of a design that already works without the animation.
