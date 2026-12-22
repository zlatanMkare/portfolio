---
title: "Parent-aware styling with :has()"
description: "Style a parent based on what's inside it — no JavaScript and no extra classes required."
date: 2026-12-20
layout: article
tags: ["Selectors", "Interactivity"]
order: 1
---

For years, styling a parent based on one of its children meant reaching for JavaScript: listen for a change, toggle a class on the wrapper, repeat. The `:has()` pseudo-class removes that middle step. It lets a selector match an element because of what it contains — or what follows it.

## The idea

`:has()` is a relational pseudo-class. Anything before it is the element you want to style; the selector inside the parentheses describes what that element must contain.

```css
/* A card that contains an image */
.card:has(> img) {
  padding-top: 0;
}

/* A field wrapper whose input is currently invalid */
.field:has(input:user-invalid) {
  border-color: crimson;
}
```

It is not limited to descendants. You can use child (`>`), next-sibling (`+`) and subsequent-sibling (`~`) combinators inside the parentheses. That means a whole section can react to which radio button is checked somewhere inside it.

::css-demo
---
title: "A plan picker that styles its own parent"
hint: "Choose a plan and watch the card, row and note react"
height: 320
html: |
  <div class="picker">
    <p class="picker-title">Choose a plan</p>
    <label class="option">
      <input type="radio" name="plan" value="starter" checked />
      <span class="option-name">Starter</span>
      <span class="option-price">$0 / mo</span>
    </label>
    <label class="option">
      <input type="radio" name="plan" value="pro" />
      <span class="option-name">Pro</span>
      <span class="option-price">$12 / mo</span>
    </label>
    <label class="option">
      <input type="radio" name="plan" value="studio" />
      <span class="option-name">Studio</span>
      <span class="option-price">$29 / mo</span>
    </label>
    <p class="picker-note"></p>
  </div>
css: |
  .picker {
    display: grid;
    width: min(100%, 400px);
    gap: 8px;
    padding: 18px;
    border: 1px solid var(--demo-line);
    border-radius: 22px;
    background: var(--demo-surface);
    transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
  }
  .picker-title {
    margin-bottom: 4px;
    color: var(--demo-muted);
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
  }
  .option {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid transparent;
    border-radius: 12px;
    cursor: pointer;
    transition: background-color .2s ease, border-color .2s ease;
  }
  .option input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--demo-bright);
  }
  .option-name {
    font-size: .9rem;
    font-weight: 600;
  }
  .option-price {
    margin-left: auto;
    color: var(--demo-muted);
    font-size: .82rem;
    font-variant-numeric: tabular-nums;
  }
  .picker-note {
    min-height: 1.4em;
    margin-top: 2px;
    color: var(--demo-muted);
    font-size: .8rem;
  }

  /* Parent-aware styling */
  .option:has(input:checked) {
    border-color: var(--demo-bright);
    background: #fff;
  }
  .option:has(input:checked) .option-price {
    color: var(--demo-accent);
    font-weight: 600;
  }
  .option:has(input:focus-visible) {
    outline: 2px solid var(--demo-accent);
    outline-offset: 2px;
  }
  .picker:has(input[value="pro"]:checked) {
    border-color: var(--demo-bright);
    box-shadow: 0 16px 34px -18px rgba(194, 65, 12, .5);
    transform: translateY(-2px);
  }
  .picker:has(input[value="starter"]:checked) .picker-note::after {
    content: "A tiny site with the essentials.";
  }
  .picker:has(input[value="pro"]:checked) .picker-note::after {
    content: "A custom domain and more room to grow.";
  }
  .picker:has(input[value="studio"]:checked) .picker-note::after {
    content: "For teams shipping several projects.";
  }
---
::

## How it works

Three separate things react to the same checked radio button:

- `.option:has(input:checked)` highlights the selected row.
- `.picker:has(input[value="pro"]:checked)` changes the border and shadow of the **whole card**.
- `.picker:has(input[value="starter"]:checked) .picker-note::after` swaps the note text with generated content.

There is no state library, no event listener and no wrapper class to keep in sync. The DOM is the state.

## Where it shines

`:has()` is especially useful for patterns that already encode state in form controls:

- **Form validation:** `.field:has(input:user-invalid)` can style the whole field wrapper, label and helper text together.
- **Cards and media:** `.card:has(> img)` or `.card:has(.badge)` can adapt spacing without extra props.
- **Navigation and disclosures:** a menu container can change its layout when a checkbox or `<details>` inside it is open.
- **Empty states:** `.list:has(> :not(li))` or `.form:has(input:placeholder-shown)` can reveal hints only when they are relevant.

Because `:has()` is a normal part of the selector, it also combines naturally with `:hover`, `:focus-within`, `:not()` and container queries.

## Keep it simple

A few rules of thumb:

- **Keep the argument narrow.** `article:has(> h2)` is easier for the browser to evaluate than a broad descendant selector on every element.
- **Do not nest `:has()` inside `:has()`.** It is invalid, so move the outer condition to another selector.
- **No pseudo-elements inside `:has()`.** `:has(::before)` will not match.
- **Use it for styling, not logic.** If the behavior needs to change beyond presentation, state in JavaScript may still be clearer.

> **Browser support:** `:has()` is part of Baseline and works in current Chrome, Edge, Safari and Firefox. If you support very old browsers, keep the default styles usable without it — here the picker still works as a plain radio group.
