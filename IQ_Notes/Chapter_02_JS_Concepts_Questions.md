# Chapter 02 — JS Concepts: Interview Questions (Basic → Moderate)

1. What is hoisting in JavaScript? Which declarations are hoisted?
2. Explain the event loop and the difference between the call stack, microtasks, and macrotasks.
3. What is a closure and provide a simple example use-case.
4. How do arrow functions differ from regular functions (this, arguments, constructors)?
5. What is the prototype chain and how does property lookup work?
6. Describe strict mode and a few problems it helps avoid.
7. What is the difference between synchronous and asynchronous code? Give examples.
8. What is a promise and how do `then`/`catch`/`finally` work?
9. When would you use `async/await` vs. plain promises?
10. Explain basic memory leaks patterns to watch for in JavaScript.

---

Answers

1. Hoisting moves declarations to the top of their scope at parse time. Function declarations are hoisted fully; `var` declarations are hoisted (initialized as `undefined`); `let`/`const` are hoisted but inaccessible until initialized (TDZ).
2. The event loop runs tasks: the call stack executes code, microtasks (Promises, queueMicrotask) run after the current stack before the next macrotask, macrotasks (setTimeout, I/O) come from the task queue. Rendering happens between task ticks.
3. A closure is a function that captures variables from its outer scope. Example: a counter factory that returns a function which updates a private `count` variable.
4. Arrow functions have no own `this` or `arguments`, cannot be used as constructors, and are shorter; regular functions have their own `this` and can be used with `new`.
5. Objects link to a prototype object via `[[Prototype]]`. Property lookup checks the object, then its prototype, and so on up the chain until `null`.
6. Strict mode (`'use strict'`) disables unsafe language features (e.g., implicit globals, `with`), throws on silent failures, and enables safer optimizations.
7. Synchronous code runs top‑to‑bottom (math ops). Asynchronous code defers work (e.g., `setTimeout`, `fetch`) and uses callbacks, promises, or async/await.
8. A Promise represents an async result (pending → fulfilled/rejected). Use `promise.then(onFulfilled).catch(onRejected).finally(onDone)` to handle outcomes.
9. Use `async/await` for clearer, linear-looking async code and easier try/catch handling; use raw promises when you need fine-grained chaining or concurrency control.
10. Memory leaks: accidental global variables, forgotten timers/intervals, DOM nodes retained by closures. Mitigate by clearing timers, removing event listeners, and avoiding long-lived closures that capture large objects.
