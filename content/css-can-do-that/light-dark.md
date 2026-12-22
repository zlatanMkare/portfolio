---
title: "One palette, two modes with light-dark()"
description: "Let CSS choose between two colors based on the active color scheme — without duplicating your rules."
date: 2026-12-12
layout: article
tags: ["Color", "Theming"]
order: 3
---

Dark mode often starts as a second stylesheet: override every color, keep two sets of variables in sync and hope they never drift apart. The `light-dark()` function takes a smaller approach. Give it two colors, and the browser picks one based on the element's active `color-scheme`.

## How it works

The function takes exactly two color values:

```css
.card {
  color-scheme: light dark;
  background: light-dark(#fffdf9, #1b1714);
  color: light-dark(#1b1612, #f7f2ea);
}
```

The first color is used when the active color scheme is light, the second when it is dark. With `color-scheme: light dark` on the root element, the user's operating system preference decides. You can also force a scope to one mode by setting `color-scheme: light` or `color-scheme: dark` on any element.

That scoping is what makes the demo below possible: a single checkbox flips `color-scheme` on the wrapper, and every `light-dark()` value inside it follows.

::css-demo
---
title: "A theme toggle without a second stylesheet"
hint: "Flip the switch to change the color scheme of the card"
height: 390
html: |
  <div class="theme-demo">
    <label class="switch">
      <input type="checkbox" id="scheme-toggle" />
      <span class="track"><span class="thumb"></span></span>
      <span class="switch-label">Dark mode</span>
    </label>
    <article class="preview">
      <p class="kicker">Preview</p>
      <h3>Morning routine</h3>
      <p class="copy">The same color tokens, picked for whichever scheme is active.</p>
      <div class="chips">
        <span>Focus</span>
        <span>Calm</span>
        <span>20 min</span>
      </div>
      <button class="cta" type="button">Start session</button>
    </article>
  </div>
css: |
  .theme-demo {
    display: grid;
    width: min(100%, 420px);
    gap: 14px;
    color-scheme: light;
  }
  .theme-demo:has(#scheme-toggle:checked) {
    color-scheme: dark;
  }
  .switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    justify-self: start;
    cursor: pointer;
  }
  .switch input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
  .track {
    display: inline-flex;
    width: 42px;
    height: 24px;
    align-items: center;
    padding: 3px;
    border-radius: 999px;
    background: light-dark(#e6dcd0, #3a332c);
    transition: background-color .25s ease;
  }
  .thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: light-dark(#fffdf9, #f7f2ea);
    box-shadow: 0 2px 6px rgba(0, 0, 0, .25);
    transition: transform .25s ease;
  }
  .switch input:checked + .track .thumb {
    transform: translateX(18px);
  }
  .switch input:focus-visible + .track {
    outline: 2px solid var(--demo-accent);
    outline-offset: 2px;
  }
  .switch-label {
    color: light-dark(#1b1612, #f7f2ea);
    font-size: .8rem;
    font-weight: 600;
  }
  .preview {
    display: grid;
    gap: 8px;
    padding: 22px;
    border: 1px solid light-dark(rgba(27, 22, 18, .12), rgba(247, 242, 234, .14));
    border-radius: 22px;
    background: light-dark(#fffdf9, #1b1714);
    color: light-dark(#1b1612, #f7f2ea);
    box-shadow: 0 22px 44px -30px light-dark(rgba(27, 22, 18, .45), rgba(0, 0, 0, .85));
    transition: background-color .3s ease, color .3s ease, border-color .3s ease;
  }
  .kicker {
    color: light-dark(#c2410c, #ff8a5b);
    font-size: .66rem;
    font-weight: 700;
    letter-spacing: .12em;
    text-transform: uppercase;
  }
  .preview h3 {
    font-size: 1.45rem;
    line-height: 1.1;
    letter-spacing: -0.035em;
  }
  .copy {
    color: light-dark(#6f665d, #b8ada1);
    font-size: .84rem;
    line-height: 1.5;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;
  }
  .chips span {
    padding: 4px 9px;
    border-radius: 999px;
    background: light-dark(#f3ebe1, #2a241f);
    color: light-dark(#5c534a, #cfc4b7);
    font-size: .7rem;
    font-weight: 600;
  }
  .cta {
    justify-self: start;
    margin-top: 8px;
    padding: 9px 16px;
    border: 0;
    border-radius: 999px;
    background: light-dark(#c2410c, #ff8a5b);
    color: light-dark(#ffffff, #1a0f09);
    font-size: .8rem;
    font-weight: 700;
  }
---
::

## Setting the color scheme

`light-dark()` needs a color scheme to respond to. The usual setup is:

```css
:root {
  color-scheme: light dark;
}
```

This also tells the browser to render native form controls, scrollbars and the canvas using the matching scheme.

If your site has a manual theme toggle, set `color-scheme` from that state instead. This site, for example, sets `color-scheme: light` on `:root` and `color-scheme: dark` when the `dark` class is active. The browser then knows which branch of every `light-dark()` pair to use.

A useful side effect: because `color-scheme` is inherited, you can force a light or dark region inside an otherwise opposite page. That is handy for previews, embedded cards and code examples.

## `light-dark()` vs custom properties

They solve different parts of the same problem:

- **`light-dark()`** is great for one-off pairs and for components that need to work in either scheme independently of the page.
- **Custom properties** are still the right choice for a full design system. Defining tokens once and switching them under `.dark` keeps names meaningful and makes changes easier to trace.

In fact, they combine nicely:

```css
:root {
  --surface: light-dark(#fffdf9, #1b1714);
  --ink: light-dark(#1b1612, #f7f2ea);
  --accent: light-dark(#c2410c, #ff8a5b);
}

.card {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid color-mix(in oklch, var(--ink), transparent 86%);
}
```

Now the tokens automatically follow whichever `color-scheme` is active, and `color-mix()` can derive borders and tints from them.

## Things to watch

- **Always set `color-scheme` explicitly.** Without it, `light-dark()` falls back to the light color.
- **Both values must be valid colors.** You cannot return shadows, gradients or arbitrary values from `light-dark()`.
- **Test contrast in both modes.** Flipping a switch is not a substitute for checking that text and controls remain readable.
- **Do not fight `prefers-color-scheme`.** If the user has chosen a theme manually, drive `color-scheme` from that choice rather than re-applying the media query on top.

> **Browser support:** `light-dark()` and `color-scheme` are part of Baseline and supported in current major browsers. The `:has()` selector used for the demo switch is also widely available; without it, the card still renders correctly in the default light scheme.
