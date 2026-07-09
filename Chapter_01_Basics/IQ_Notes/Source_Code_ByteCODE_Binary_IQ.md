# Source Code → ByteCODE → Binary

The full pipeline from JavaScript source to machine execution.

## Code Example

```js
let x = 10;
console.log(x);
```

## Breakdown Table

| Layer | What It Is | What Happens Here | Where It Lives |
|-------|-----------|-------------------|----------------|
| **Source Code** | Human-written JS text | `let x = 10; console.log(x);` — you write this in a `.js` file | Your editor, `02_let_concept.js` |
| **ByteCODE** | Intermediate representation (V8 bytecode / AST-level IR) | Parser builds an AST → Ignition (V8's interpreter) generates compact bytecode — a sequence of opcodes the VM can execute directly without translation | V8 memory (not on disk) |
| **Binary** | Machine code (native CPU instructions) | TurboFan (V8's JIT compiler) profiles hot bytecode paths and compiles them down to x86/x64/ARM machine instructions that the CPU executes directly | CPU pipeline / L1 cache |

## How `let x = 10;` Travels Through Each Layer

### 1. Source Code

```js
let x = 10;
```

- A string of characters you typed in the file.
- No execution happens here — it's just text on disk.
- V8's parser reads this character-by-character.

### 2. ByteCODE (V8 Ignition)

The parser produces an AST:

```
LexicalDeclaration
 ├── kind: "let"
 ├── declarations
 │    └── VariableDeclarator
 │         ├── id: Identifier "x"
 │         └── init: NumericLiteral 10
```

Ignition generates bytecode (V8 bytecode mnemonics, simplified):

```
0:  LdaSmi [10]        // Load Small Integer 10 into accumulator
1:  Star r0            // Store accumulator to register r0 (binding x)
2:  LdaGlobal [console] // Load `console` from global scope
3:  Star r1            // Store to register r1
4:  LdaNamedProperty r1, [log]  // Load `console.log` method
5:  Move r0, r1        // Move x's value into argument position
6:  CallProperty1 r1, r1-r0     // Call console.log(x)
7:  Return
```

Key differences from source:
- `let` is resolved at parse time — the scope is baked into the bytecode.
- Variable names become register addresses (`r0`, `r1`).
- The semantic meaning is preserved but rewritten as stack-machine ops.

### 3. Binary (V8 TurboFan JIT)

After the function runs a few times, TurboFan says "this is hot" and compiles:

```
; x86-64 machine code (simplified)
mov    QWORD PTR [rbp-0x8], 0xa    ; x = 10 (0xa = hex for 10)
mov    rdi, [console_addr]         ; load console object
call   [console_log_addr]          ; call the native log function
```

- No more opcodes — these are real CPU instructions.
- The variable `x` is a stack slot (`[rbp-0x8]`).
- The JIT can inline and optimize based on runtime types.

## Pipeline Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    SOURCE CODE (.js file)                    │
│                  let x = 10; console.log(x);                 │
└──────────────────────┬──────────────────────────────────────┘
                       │ Parser (Scanner → Tokenizer → AST)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    BYTECODE (Ignition)                       │
│                                                             │
│  ┌─────┬──────┬──────────┬────────┬────────┬──────────┐    │
│  │LdaSmi│ Star │LdaGlobal│  Star  │LdaProp │ CallProp │    │
│  │  10  │  r0  │ [cons]  │   r1   │ [log]  │ r1(r0)   │    │
│  └─────┴──────┴──────────┴────────┴────────┴──────────┘    │
│                                                             │
│  • Stack-machine IR — compact, portable                     │
│  • Executes directly (no waiting for JIT)                   │
└──────────────────────┬──────────────────────────────────────┘
                       │ Hot code? → TurboFan compiles
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                     BINARY (TurboFan JIT)                    │
│                                                             │
│  mov  QWORD PTR [rbp-0x8], 0xa                             │
│  mov  rdi, [r8+0x1f]         ; console binding             │
│  call [r9+0x30]              ; console.log addr             │
│                                                             │
│  • Native CPU instructions (x86, ARM, etc.)                 │
│  • Type-specialized, inlined, register-allocated            │
│  • Runs at near-native speed                                │
└─────────────────────────────────────────────────────────────┘
                       │
                       ▼
                  CPU executes
                  "10" printed to console
```

## TL;DR

| Stage | Format | Who Does It | Speed |
|-------|--------|-------------|-------|
| **Source Code** | Text (`.js`) | You | — |
| **ByteCODE** | V8 bytecode opcodes | Ignition (interpreter) | Fast start |
| **Binary** | x86/ARM machine code | TurboFan (JIT compiler) | Fast loops |

- Source code is what you write.
- ByteCODE is what Ignition runs immediately — fast startup, no compile wait.
- Binary machine code is what TurboFan produces for hot paths — near-native speed.
- The JIT *lazily* compiles only the functions that run many times.
