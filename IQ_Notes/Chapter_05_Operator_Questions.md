# Chapter 05 — Operators: Interview Questions (Basic → Moderate)

1. List the main operator categories in JavaScript and give a short example of each.
2. What is the difference between `==` and `===`? When should you prefer one over the other?
3. Explain operator precedence with an example. How can you avoid precedence-related bugs?
4. What are short-circuit evaluation and common use-cases for `&&` and `||`?
5. How do compound assignment operators work (e.g., `+=`, `*=`)?
6. What do the unary operators `typeof`, `delete`, and `void` do?
7. How do bitwise operators work and why are they less common in high-level JS code?
8. What are the increment (`++`) and decrement (`--`) operator differences between prefix and postfix forms?
9. Explain the comma operator and a situation where it might appear.
10. What pitfalls exist with numeric operators (floating point precision) and how can you mitigate them?

---

Answers

1. Categories: arithmetic (`+ - * /`), assignment (`=` & `+=`), comparison (`==`, `===`, `>`, `<`), logical (`&&`, `||`, `!`), bitwise (`& | ^`), unary (`typeof`), ternary (`cond ? a : b`).
2. `==` performs type coercion before comparison; `===` compares value and type. Prefer `===` to avoid coercion surprises.
3. Precedence determines evaluation order: `1 + 2 * 3` equals `7` because `*` runs before `+`. Use parentheses to make intent explicit.
4. Short-circuit: `a && b` returns `a` if falsy, otherwise `b`; `a || b` returns `a` if truthy, otherwise `b`. Use for default values and conditional execution.
5. Compound assignments combine an operation with assignment: `x += 2` is `x = x + 2`.
6. `typeof` returns a type string; `delete` removes object properties; `void` evaluates an expression and returns `undefined` (rarely used).
7. Bitwise operators operate on 32-bit integer representations and are used for low-level tasks; less common because JS is high-level and uses floating point numbers.
8. Prefix `++x` increments then returns the value; postfix `x++` returns the old value then increments.
9. The comma operator evaluates multiple expressions and returns the last one: `(a = 1, b = 2, a + b)` → `3`. It's rare but appears in for-loops or compact expressions.
10. Floating point precision: operations like `0.1 + 0.2 !== 0.3`. Mitigate with rounding, `Number.EPSILON` comparisons, or use integers/BigInt for exact arithmetic when appropriate.

New examples: `11_String.js` to `15_Null_coelescing.js`

11. What does the `+` operator do when one operand is a string?
12. What is the ternary operator and what are its three parts?
13. Why should deeply nested ternary expressions be used carefully?
14. What is the difference between prefix and postfix increment/decrement operators?
15. What does the nullish coalescing operator (`??`) do, and how is it different from `||`?

Answers for new examples

11. If either operand is a string, `+` usually performs string concatenation, so `"Hi" + "Dev"` produces `"HiDev"`. Other arithmetic operators generally coerce strings to numbers.
12. The ternary operator is a compact conditional expression: `condition ? valueIfTrue : valueIfFalse`.
13. Nested ternaries can be difficult to read and maintain. Use parentheses, clear formatting, or `if/else` when there are several conditions.
14. Prefix (`++value`) changes the value before the expression uses it; postfix (`value++`) uses the old value and changes it afterward.
15. `??` uses the right side only when the left side is `null` or `undefined`. `||` also replaces other falsy values such as `0`, `false`, and `""`.
