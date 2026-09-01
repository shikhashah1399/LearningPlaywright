# Chapter 01 — Basics: Interview Questions (Basic → Moderate)

1. What does `console.log()` do and how do you run a `.js` file locally?
2. Explain the difference between `var`, `let`, and `const`.
3. What is the global object in Node.js and in a browser?
4. How do single-line and multi-line comments look in JavaScript?
5. What are primitive data types in JavaScript? Give examples.
6. What is the difference between an expression and a statement?
7. How does JavaScript handle undeclared vs. declared-but-unassigned variables?
8. What is `NaN` and how can you check for it reliably?
9. Explain what `typeof` returns for `null`, `undefined`, and arrays.
10. How do you print a formatted string using template literals?

---

Answers

1. `console.log()` writes output to the JavaScript runtime console; run a file with `node file.js`.
2. `var` is function-scoped and hoisted (can be redeclared); `let` and `const` are block-scoped. `let` can be reassigned, `const` cannot. `let`/`const` have TDZ.
3. In Node.js the global object is `global`; in browsers it's `window` (and `globalThis` is a standard cross‑env reference).
4. Single-line: `// comment`. Multi-line: `/* comment */`.
5. Primitives: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`.
6. Expression produces a value (e.g., `2 + 3`); statement performs an action (e.g., `if (...) { ... }`).
7. Using an undeclared variable throws `ReferenceError`; a declared-but-unassigned variable exists and has value `undefined`.
8. `NaN` means Not‑a‑Number (result of invalid numeric operations). Use `Number.isNaN(value)` to check reliably.
9. `typeof null` returns `'object'` (legacy quirk), `typeof undefined` returns `'undefined'`. Arrays are objects: `typeof [] === 'object'` but `Array.isArray()` returns `true` for arrays.
10. Use template literals with backticks and `${}` interpolation, e.g. ``console.log(`Hello ${name}, id=${id}`)``.
