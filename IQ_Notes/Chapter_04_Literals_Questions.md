# Chapter 04 — Literals: Interview Questions (Basic → Moderate)

1. What is a literal in JavaScript? Give examples of common literal types.
2. How do template literals differ from regular string literals? Provide an example.
3. What are numeric literals and how can you write binary/octal/hex literals?
4. What is the difference between `null` and `undefined`?
5. How are object and array literals created? Show short examples.
6. What are RegExp literals and when would you use them?
7. Explain BigInt and when to use it instead of Number.
8. How do you create a symbol literal and what are symbols used for?
9. What pitfalls exist when comparing literal values (e.g., `0` vs `""`)?
10. How does JSON relate to JavaScript literals and what differences should you be aware of?

---

Answers

1. A literal is a fixed value written directly in code: strings (`'a'`), numbers (`42`), booleans (`true`), objects (`{}`), arrays (`[]`).
2. Template literals use backticks, allow `${}` interpolation and multiline strings: `` `Hi ${name}` ``.
3. Numeric literals: decimal `42`, binary `0b1010`, octal `0o52`, hex `0x2A`.
4. `null` is an explicit empty value; `undefined` means a variable has been declared but not assigned (or missing property).
5. Object literal: `{ key: 'value' }`. Array literal: `[1, 2, 3]`.
6. RegExp literals use `/pattern/flags`, e.g., `/\d+/g`, and are convenient for pattern matching and searching strings.
7. `BigInt` (`123n`) represents integers beyond `Number.MAX_SAFE_INTEGER` and avoids precision loss for very large integers.
8. Create a symbol with `Symbol('desc')`. Symbols are unique and used for private or library-specific object keys.
9. Pitfalls: loose equality (`==`) coerces types (`'' == 0` is `true`), so prefer `===`. Watch empty strings and zero when using truthiness.
10. JSON is a string data format similar to JS literals but stricter: keys/strings must be double-quoted; no `undefined`, functions, or symbols.
