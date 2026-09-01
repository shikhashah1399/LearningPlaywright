# JavaScript Keywords

Keywords are **reserved words** in JavaScript that have special meaning to the language. You **cannot** use them as identifiers (variable names, function names, etc.).

Unlike identifiers — which must follow specific rules (no reserved words, must start with `$`, `_`, or a letter) — keywords are baked into the language grammar.

---

## 1. Complete List of JavaScript Reserved Keywords

These are **always reserved** — cannot be used as identifiers anywhere:

| Keyword | Category | Purpose |
|---------|----------|---------|
| `await` | Async | Pause async function execution until Promise settles |
| `break` | Control Flow | Exit a loop or `switch` block |
| `case` | Control Flow | Label a branch inside `switch` |
| `catch` | Error Handling | Handle an exception thrown in `try` |
| `class` | OOP | Define a class |
| `const` | Declaration | Declare a block-scoped constant (must initialize) |
| `continue` | Control Flow | Skip to next iteration of a loop |
| `debugger` | Debugging | Invokes available debugger (breakpoint) |
| `default` | Control Flow | Fallback branch in `switch` / export default |
| `delete` | Operator | Delete a property from an object |
| `do` | Control Flow | Start a `do-while` loop |
| `else` | Control Flow | Alternate branch for `if` |
| `enum` | Future Reserved | Reserved for future use (never adopted yet) |
| `export` | Module | Export values from a module |
| `extends` | OOP | Inherit from a parent class |
| `false` | Literal | Boolean `false` value |
| `finally` | Error Handling | Block that always runs after `try/catch` |
| `for` | Control Flow | Start a `for` loop |
| `function` | Declaration | Define a function |
| `if` | Control Flow | Conditional execution |
| `import` | Module | Import values into a module |
| `in` | Operator | Check if property exists in object |
| `instanceof` | Operator | Test if object is instance of constructor |
| `let` | Declaration | Declare a block-scoped variable |
| `new` | Operator | Create an instance of a constructor/class |
| `null` | Literal | Represents "nothing" / empty value |
| `return` | Control Flow | Exit a function and optionally return a value |
| `super` | OOP | Reference parent class methods/constructor |
| `switch` | Control Flow | Multi-way branching |
| `this` | Context | Reference current execution context (object) |
| `throw` | Error Handling | Throw a custom exception |
| `true` | Literal | Boolean `true` value |
| `try` | Error Handling | Wrap code that might throw |
| `typeof` | Operator | Return type of a value as a string |
| `var` | Declaration | Declare a function-scoped variable (legacy) |
| `void` | Operator | Evaluate expression and return `undefined` |
| `while` | Control Flow | Start a `while` loop |
| `with` | Context | Extend scope chain (deprecated, strict mode illegal) |
| `yield` | Generator | Pause/resume a generator function |

---

## 2. Reserved for Future Use

These were reserved in earlier specs but never used. Still can't use them as identifiers in strict mode:

| Keyword | Notes |
|---------|-------|
| `implements` | Reserved for future interfaces |
| `interface` | Reserved for future interfaces |
| `package` | Reserved for future packages |
| `private` | Reserved for future access modifiers |
| `protected` | Reserved for future access modifiers |
| `public` | Reserved for future access modifiers |
| `static` | **Now actually used** — class static methods/fields |

> **Note:** `static` was "future reserved" in ES3/ES5 but became a real keyword in ES6+. The others remain reserved in strict mode only.

---

## 3. Special Identifiers (Not Keywords, But Have Special Meaning)

These are **not reserved words** — you *can* technically use them as identifiers (though you shouldn't):

| Identifier | Context | What It Does |
|------------|---------|--------------|
| `Infinity` | Global property | Numeric infinity (`1/0`) |
| `NaN` | Global property | Not-a-Number (`0/0`) |
| `undefined` | Global property | The undefined primitive value |
| `globalThis` | Global property | Global object in any environment |

These are properties of the global object — not keywords. The parser treats them as regular identifiers that happen to already exist.

---

## 4. Contextual Keywords (Soft Reserved)

These words are only special in **certain syntactic positions**. Outside those positions, they can be used as identifiers:

| Keyword | When It's Special | Example |
|---------|------------------|---------|
| `async` | Before a function declaration/expression | `async function foo() {}` |
| `of` | After `for` | `for (const x of arr)` |
| `from` | After `import` / `export` | `import x from './m.js'` |
| `as` | In `import` / `export` / type annotations | `import {x as y}` |
| `meta` | After `import` | `import.meta` (special object) |
| `target` | After `new` | `new.target` (constructor ref) |
| `get` | Inside object literal / class | `get prop() { ... }` |
| `set` | Inside object literal / class | `set prop(v) { ... }` |

---

## 5. Keywords: Strict Mode vs Sloppy Mode

| Keyword | Sloppy Mode | Strict Mode |
|---------|:-----------:|:-----------:|
| `with` | ✅ Allowed (but not recommended) | ❌ Illegal (SyntaxError) |
| `implements` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `interface` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `let` | ✅ Allowed as identifier (bad idea) | ❌ Cannot use as identifier |
| `package` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `private` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `protected` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `public` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `yield` | ✅ Allowed as identifier | ❌ Cannot use as identifier |
| `static` | ✅ Allowed as identifier | ❌ Cannot use as identifier |

**Rule of thumb:** Always use strict mode (`"use strict"` or ES modules) — it catches these mistakes at parse time.

---

## 6. Keywords vs Identifiers — Side-by-Side

| Aspect | Keywords | Identifiers |
|--------|----------|-------------|
| **Can you use it as a variable name?** | ❌ No | ✅ Yes |
| **Has fixed meaning in the language?** | ✅ Yes | ❌ No (you define it) |
| **Examples** | `if`, `for`, `let`, `class` | `myVar`, `x`, `$count`, `_temp` |
| **Naming rules** | Fixed by spec | Must start with `$`, `_`, or letter; rest can include digits |
| **Case-sensitive?** | Yes — `typeof` works, `Typeof` doesn't | Yes — `myVar` ≠ `myvar` |
| **Can it change meaning?** | ❌ Never | ✅ You assign its value |
| **Parsing priority** | Always wins — parser recognizes it first | Lower priority — only valid if not a keyword |

---

## 7. Declaration Keywords Comparison

| Keyword | Scope | Hoisting | Reassign? | Redeclare? | Temporal Dead Zone? |
|---------|-------|:--------:|:---------:|:----------:|:-------------------:|
| `var` | Function-scoped | Yes (undefined) | ✅ Yes | ✅ Yes | ❌ No |
| `let` | Block-scoped | Yes (TDZ) | ✅ Yes | ❌ No | ✅ Yes |
| `const` | Block-scoped | Yes (TDZ) | ❌ No | ❌ No | ✅ Yes |

---

## 8. Quick Mnemonic: Keywords You'll Use Daily

### Control Flow (10)
`if` `else` `switch` `case` `break` `default` `for` `while` `do` `continue`

### Declarations (3)
`var` `let` `const`

### Functions & Classes (6)
`function` `return` `class` `extends` `super` `new`

### Error Handling (4)
`try` `catch` `finally` `throw`

### Objects & Operators (5)
`this` `delete` `typeof` `instanceof` `in`

### Async & Generators (3)
`async` `await` `yield`

### Modules (3)
`import` `export` `from`

### Literals (3)
`true` `false` `null`

---

## TL;DR — One-Line Rule

> **If the word is already used by JavaScript to do something specific, don't name your variable with it.**
> ECMA-262 defines ~47 permanently reserved keywords + a handful of contextual keywords + ~8 future-reserved in strict mode.
> Use `const`, `let`, `var`, or `function` to create identifiers — none of those keywords themselves can be identifiers.
