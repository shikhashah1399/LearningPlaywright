# Chapter 03 — Identifiers: Interview Questions (Basic → Moderate)

1. What are the rules for valid identifier names in JavaScript?
2. Can you use reserved keywords as identifiers? Explain with examples.
3. Is JavaScript case-sensitive for identifiers? Give examples.
4. What naming conventions are commonly used (camelCase, PascalCase, snake_case)? When to use each?
5. What characters are allowed at the start of an identifier and in subsequent positions?
6. What problems can arise from poorly chosen identifier names?
7. How do identifier scope and lifetime differ between `var`, `let`, and `const`?
8. Explain the Temporal Dead Zone (TDZ) in relation to `let` and `const`.
9. How would you validate or sanitize user-provided property names before using them as identifiers?
10. What are some best practices for naming functions and constants?

---

Answers

1. Identifiers must start with a letter, `$`, or `_` (or Unicode letter). Subsequent characters may include digits. No spaces or most punctuation.
2. Reserved keywords (e.g., `if`, `for`, `class`) cannot be used as identifiers; contextual keywords may be used in non‑reserved positions but avoid them.
3. Yes — `myVar` and `myvar` are different identifiers.
4. `camelCase` for variables/functions, `PascalCase` for classes/constructors, `snake_case` less common in JS, SCREAMING_SNAKE for constants.
5. Start: letter/`$`/`_`/Unicode. Following: letters, digits, `$`, `_`, Unicode combining marks.
6. Poor names cause confusion, hard-to-maintain code, accidental shadowing or collisions, and unclear intent.
7. `var` is function-scoped and hoisted; `let`/`const` are block-scoped. `const` must be initialized and cannot be reassigned.
8. TDZ is the region between block start and the `let`/`const` declaration where accessing the identifier throws `ReferenceError`.
9. Don’t interpolate into code; validate strings with a regex, use bracket property access `obj[propName]`, and avoid `eval` or `new Function`.
10. Use clear, descriptive names; functions should be verbs (`calculateTotal`), constants uppercase (`MAX_RETRIES`), avoid single-letter names except in small scopes.
