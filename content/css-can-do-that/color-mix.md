---
title: "Mixing colors in CSS with color-mix()"
description: "Build tints, shades and entire palettes from two colors — no preprocessor and no extra variables."
date: 2026-12-08
layout: article
tags: ["Color", "Custom properties"]
order: 4
---

A design system usually needs more than one color: a base brand color, a lighter tint for hover states, a darker shade for text, a translucent version for backgrounds. Preprocessors have handled this for years. `color-mix()` brings the same idea to native CSS, and it works with custom properties at runtime.

## The syntax

`color-mix()` takes a color interpolation method, followed by two colors with optional percentages:

```css
.button {
  background: color-mix(in oklch, #e4572e 80%, white);
  color: color-mix(in srgb, #181411 70%, transparent);
}
```

If you only give a percentage to one color, the other gets the rest. Mixing with `transparent` is a quick way to create an alpha variant of any color.

## A palette from two colors

The demo below picks a base color and a second color, then generates six swatches with `color-mix()`. The mixing happens in `oklch`, which tends to keep intermediate steps perceptually even.

::css-demo
---
title: "A tiny palette generator"
hint: "Pick a base color and a mixing color"
height: 330
html: |
  <div class="mixer">
    <fieldset class="controls">
      <legend>Base color</legend>
      <label><input type="radio" name="base" id="base-orange" checked /><span>Orange</span></label>
      <label><input type="radio" name="base" id="base-teal" /><span>Teal</span></label>
      <label><input type="radio" name="base" id="base-violet" /><span>Violet</span></label>
    </fieldset>
    <fieldset class="controls">
      <legend>Mix with</legend>
      <label><input type="radio" name="mix" id="mix-white" checked /><span>White</span></label>
      <label><input type="radio" name="mix" id="mix-ink" /><span>Ink</span></label>
    </fieldset>
    <div class="swatches" aria-hidden="true">
      <div class="swatch" style="--p: 0%"><span>0%</span></div>
      <div class="swatch" style="--p: 20%"><span>20%</span></div>
      <div class="swatch" style="--p: 40%"><span>40%</span></div>
      <div class="swatch" style="--p: 60%"><span>60%</span></div>
      <div class="swatch" style="--p: 80%"><span>80%</span></div>
      <div class="swatch" style="--p: 100%"><span>100%</span></div>
    </div>
  </div>
css: |
  .mixer {
    display: grid;
    width: min(100%, 540px);
    gap: 14px;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0;
    margin: 0;
    border: 0;
  }
  .controls legend {
    width: 100%;
    padding: 0;
    margin-bottom: 6px;
    color: var(--demo-muted);
    font-size: .66rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
  }
  .controls label {
    position: relative;
    cursor: pointer;
  }
  .controls input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
  .controls span {
    display: inline-flex;
    padding: 6px 12px;
    border: 1px solid var(--demo-line);
    border-radius: 999px;
    background: var(--demo-surface);
    font-size: .78rem;
    font-weight: 600;
    transition: background-color .2s ease, color .2s ease, border-color .2s ease;
  }
  .controls input:checked + span {
    border-color: var(--demo-ink);
    background: var(--demo-ink);
    color: var(--demo-bg);
  }
  .controls input:focus-visible + span {
    outline: 2px solid var(--demo-accent);
    outline-offset: 2px;
  }
  .swatches {
    --base: #e4572e;
    --mix: #ffffff;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    overflow: hidden;
    border: 1px solid var(--demo-line);
    border-radius: 16px;
    background: var(--demo-surface);
  }

  /* Pick colors with :has() */
  .mixer:has(#base-teal:checked) .swatches { --base: #0f8f82; }
  .mixer:has(#base-violet:checked) .swatches { --base: #6d4aff; }
  .mixer:has(#mix-ink:checked) .swatches { --mix: #1b1612; }

  /* Mix them in oklch */
  .swatch {
    display: flex;
    height: 128px;
    align-items: flex-end;
    padding: 8px;
    background: color-mix(in oklch, var(--base), var(--mix) var(--p));
    transition: background-color .35s ease;
  }
  .swatch span {
    padding: 2px 5px;
    border-radius: 6px;
    background: rgba(255, 253, 249, .84);
    color: #1b1612;
    font-family: ui-monospace, monospace;
    font-size: .62rem;
    font-weight: 600;
  }
---
::

## How it works

The key rule is short:

```css
.swatch {
  background: color-mix(in oklch, var(--base), var(--mix) var(--p));
}
```

Each swatch sets its own `--p` value (`0%` through `100%`) inline. The radio buttons change `--base` and `--mix` on the swatch grid. When either changes, the browser recomputes all six colors.

- **`in oklch`** interpolates in a perceptually uniform space, so the middle steps tend to look balanced rather than muddy.
- **`in srgb`** is the classic RGB blend and is often fine for simple lighten/darken tints.
- **Other spaces** such as `oklab`, `lab`, `lch`, `hsl` and `srgb-linear` are also available depending on what you need.
- **The percentage** controls how much of the second color is used. The first color receives the remainder.

## Practical uses

- **Hover and active states:** `color-mix(in oklch, var(--accent), black 12%)` gives you a darker accent without adding another token.
- **Tinted surfaces:** mix a background color with a little of your accent for cards, callouts and selection states.
- **Alpha variants:** `color-mix(in srgb, var(--ink) 70%, transparent)` creates a muted version of any text color.
- **Theme adaptation:** because custom properties can change at runtime, the same `color-mix()` rule can produce different palettes in light and dark mode.

If you need a hard fallback for very old browsers, declare the solid color first and the mixed color second:

```css
.card {
  background: #fffdf9;
  background: color-mix(in oklch, #fffdf9 92%, #e4572e);
}
```

> **Browser support:** `color-mix()` is part of Baseline and supported in all current major browsers. It works with custom properties, which makes it especially useful alongside theming and container-aware components.
