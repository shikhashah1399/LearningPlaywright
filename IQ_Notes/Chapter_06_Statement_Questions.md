# Chapter 06 — Statements: Interview Questions (Basic → Moderate)

These questions are based on `Chapter_06_Statement/16_IfElse.js`.

1. What is the purpose of an `if` statement?
2. When does the code inside an `else` block run?
3. How do you check more than two possible conditions?
4. What is a nested `if` statement?
5. In an `else if` chain, how many branches can execute?
6. What happens when none of the conditions in an `if/else if` chain is true and there is no `else` block?
7. How can comparison and logical operators be used in conditions?
8. What is the difference between checking `score >= 70` and `score >= 70 && score < 80`?
9. How can you prevent an `if` statement from becoming difficult to read?
10. When might a `switch` statement be a better choice than a long `else if` chain?

---

Answers

1. `if` conditionally executes a block when its condition is truthy.
2. The `else` block runs when the preceding `if` condition is falsy.
3. Use `else if` for additional conditions, followed by an optional `else` fallback.
4. A nested `if` is an `if` statement inside another conditional block. It is useful when the inner check depends on the outer check being true.
5. At most one branch executes: the first truthy condition wins. The remaining branches are skipped.
6. Nothing in that chain executes, and the program continues with the next statement.
7. Comparisons such as `>=` produce boolean results, while `&&` and `||` combine conditions. Example: `score >= 70 && score < 80`.
8. `score >= 70` includes every score from 70 upward; the combined condition limits the range to 70 through 79.999... (for integer scores, 70–79).
9. Use descriptive variables, consistent indentation, simple conditions, and helper functions when the logic becomes complex.
10. `switch` can be clearer when comparing one value against many fixed values. Use `if/else` for ranges or unrelated conditions.