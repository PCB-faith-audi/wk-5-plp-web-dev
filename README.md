# wk-5-plp (JavaScript basics)

A small learning workspace for JavaScript fundamentals: operators, functions, basic DOM manipulation, and loop patterns.

## What’s inside

- [index.html](index.html)
  - Minimal page that logs a couple of variables using an inline `<script>`.
  - Loads the external script [js/script.js](js/script.js).
  - Includes a button that calls `changeText()`.

- [js/script.js](js/script.js)
  - Console output examples (numbers, operators, comparisons).
  - Function styles: declaration, function expression, and arrow function.
  - Parameters + return values (`multiply`).
  - DOM manipulation (`changeText`): updates the `<h1 id="title">`, changes its color, and appends a new `<div>` to the page.

- [arithmetic-operators.js](arithmetic-operators.js)
  - Arithmetic operators (`+`, `-`, `*`, `/`, `%`).
  - Compound assignment operators (`+=`, `*=`).

- [loops/](loops/)
  - [loops/for.js](loops/for.js): basic `for` loop.
  - [loops/while.js](loops/while.js): `while` loop with increment.
  - [loops/do...while.js](loops/do...while.js): `do...while` runs at least once.
  - [loops/break.js](loops/break.js): stopping a loop early with `break`.
  - [loops/continue.js](loops/continue.js): skipping an iteration with `continue`.
  - [loops/for...in.js](loops/for...in.js): iterating object keys.
  - [loops/for...of.js](loops/for...of.js): iterating array values.
  - [loops/Nested-loops/](loops/Nested-loops/)
    - [loops/Nested-loops/array.js](loops/Nested-loops/array.js): iterating through an array.
    - [loops/Nested-loops/strings.js](loops/Nested-loops/strings.js): iterating through characters in a string.

## How to run

### Option A: Run the browser (DOM demo)

1. Open [index.html](index.html) in a browser (double-click, or use VS Code “Open with Live Server” if you have it).
2. Open DevTools Console.
3. Click the button to trigger `changeText()` and observe:
   - the header text changes
   - the header color changes
   - a new `div` is appended to the page

### Option B: Run the scripts with Node.js (console demos)

If Node is installed, you can run any `.js` file that doesn’t depend on the DOM:

- Run arithmetic examples:
  - `node arithmetic-operators.js`

- Run loop examples:
  - `node loops/for.js`
  - `node loops/while.js`
  - `node loops/do...while.js`
  - `node loops/break.js`
  - `node loops/continue.js`
  - `node loops/for...in.js`
  - `node loops/for...of.js`
  - `node loops/Nested-loops/array.js`
  - `node loops/Nested-loops/strings.js`

Note: [js/script.js](js/script.js) includes DOM operations (`document.getElementById`, `document.createElement`), so it’s intended to be run in the browser via [index.html](index.html), not directly with Node.
