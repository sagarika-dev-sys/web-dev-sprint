# Module 16: JavaScript (Part 1) — Basics, Variables & Primitive Types

## 1. Console, Variables & Keywords
* **Browser Console (REPL):** Read–Evaluate–Print–Loop environment (`Ctrl + Shift + J`) for quick JS testing.
* **Keywords:**
  * `let` — Block-scoped, can be reassigned (default choice for changing values).
  * `const` — Block-scoped, cannot be reassigned (must be initialized on declaration).
  * `var` — Legacy function-scoped syntax; avoid in modern JS.
* **Identifier Rules:** Letters, digits, `_`, and `$` only; cannot start with a digit; case-sensitive; no reserved keywords; use **camelCase** by convention (`totalPrice`).

## 2. Data Types & TypeScript
* **Primitive Types:** `Number`, `String`, `Boolean`, `Undefined`, `Null`, `BigInt`, `Symbol`.
* **Dynamic Typing:** JS variables can change types at runtime (`let a = 5; a = "hi";`).
* **TypeScript:** A statically typed superset of JavaScript (by Microsoft) that enforces types before runtime to catch bugs early.

## 3. Numbers, Operations, `NaN` & Precedence
* **Single Number Type:** JS stores integers, floats, positive, and negative numbers under one `Number` type.
* **Arithmetic & Assignment:** `+`, `-`, `*`, `/`, `%` (modulo), `**` (exponentiation); shorthand `+=`, `-=`, `*=`, `/=`, `%=`.
* **Unary Operators:** Pre-increment (`++a` updates then uses) vs. post-increment (`a++` uses then updates); same for `--a` / `a--`.
* **`NaN` (Not a Number):** Represents an invalid numeric result (e.g., `0 / 0`, `NaN + 1`). **Quirk:** `typeof NaN === "number"`.
* **Operator Precedence (High → Low):** `()` → `**` (right-to-left) → `*`, `/`, `%` (left-to-right) → `+`, `-` (left-to-right).

## 4. Strings, `null` & `undefined`
* **Strings & Indices:** Text inside `'...'`, `"..."`, or `` `...` ``; 0-indexed (`str[0]`, `str[str.length - 1]`). Concatenate with `+`.
* **`undefined`:** Declared variable with no assigned value yet (`let x;`).
* **`null`:** Intentional absence of any value (`let user = null;`).

---

# Module 17: JavaScript (Part 2) — Operators, Conditionals & I/O

## 1. Setup, Output & Template Literals
* **Linking JS:** Place `<script src="app.js"></script>` right before `</body>` so HTML loads first.
* **Console & Browser Popups:** `console.log()`, `console.error()`, `console.warn()`, `alert("msg")`, and `prompt("Enter name:")` (always returns a **string** or `null`).
* **Template Literals:** Use backticks and `${}` to embed expressions cleanly:
  ```js
  let total = `Price is ${pencil + eraser} rupees.`;
  ```

## 2. Comparison & Logical Operators
* **Loose (`==`) vs. Strict (`===`):**
  * `==` compares **value only** after type coercion (`5 == "5"` is `true`).
  * `===` compares **value AND type** (`5 === "5"` is `false`) — always prefer `===` and `!==`.
* **Non-Number Comparisons:** Characters compare by **Unicode values** (`'a' < 'b'` is `true`; `'A'` is `65`, `'a'` is `97`, so `'a' > 'A'` is `true`).
* **Logical Operators:** `&&` (AND), `||` (OR), `!` (NOT).

## 3. Conditionals & Truthy/Falsy
* **Control Flow:** `if`, `else if`, `else`, nested `if-else`, and `switch` (always include `break;` to prevent fall-through).
* **Truthy & Falsy:** Everything in JS evaluates to `true` in a boolean context **except these falsy values**:
  > `false`, `0`, `-0`, `0n` (BigInt zero), `""` (empty string), `null`, `undefined`, `NaN`

---

# Module 18: JavaScript (Part 3) — Strings & Arrays

## 1. String Methods (Immutable)
Strings in JS are **immutable**—no method modifies the original string; every method returns a **new** string.

| Method | Behavior |
| :--- | :--- |
| `str.trim()` | Removes leading & trailing whitespace (not internal spaces). |
| `str.toUpperCase()` / `str.toLowerCase()` | Returns all uppercase / lowercase copy. |
| `str.indexOf(sub)` | Returns first index of `sub`, or `-1` if not found. |
| `str.slice(start, end)` | Extracts substring from `start` up to `end - 1` (negative index counts from end). |
| `str.replace(old, new)` | Replaces the **first** occurrence of `old` with `new`. |
| `str.repeat(n)` | Repeats the string `n` times. |

* **Method Chaining:** Evaluated left-to-right: `str.trim().toUpperCase()`.

## 2. Arrays (Mutable & Dynamic)
* **Creation:** `let arr = ["apple", 42, true];` — JS arrays are **mutable** (`arr[0] = "mango"`) and can hold mixed types.
* **Core Array Methods:**

| Method | Mutates Original? | Behavior |
| :--- | :---: | :--- |
| `push(x)` / `pop()` | Yes | Add to / remove from the **end**. |
| `unshift(x)` / `shift()` | Yes | Add to / remove from the **start**. |
| `indexOf(x)` / `includes(x)` | No | Returns index (`-1` if absent) / returns `true` or `false`. |
| `arr1.concat(arr2)` | No | Merges arrays and returns a new array. |
| `reverse()` | Yes | Reverses array in place. |
| `slice(start, end)` | No | Returns shallow copy from `start` to `end - 1`. |
| `splice(start, deleteCount, ...items)` | Yes | Deletes, replaces, or inserts elements in place. |
| `sort()` | Yes | **Gotcha:** Converts elements to **strings** and sorts lexicographically (`[10, 2].sort()` → `[10, 2]`). |

## 3. Array References, `const` Arrays & Nesting
* **Array References:** Array variables store a **memory address**, not raw values. `[1] === [1]` is `false` (two separate addresses), while `let copy = arr; copy === arr;` is `true` (modifying `copy` also modifies `arr`).
* **Constant Arrays (`const arr = [1, 2]`):** You **can** push, pop, or update elements (`arr.push(3)`), because the memory address stays the same; you **cannot** reassign the variable (`arr = [4, 5]` throws an error).
* **Nested (2D) Arrays:** Access via `matrix[row][col]` (e.g., Tic-Tac-Toe board `[['X', null, 'O'], ...]`).

---

# Module 19: JavaScript (Part 4) — Loops (Part A)

## 1. `for` Loops & Dry Runs
```js
for (let i = 1; i <= 15; i += 2) {
  console.log(i); // Prints odd numbers 1–15
}
```
* **Dry Run:** Trace variable state line-by-line (init → check condition → run body → update) to verify loop bounds (odd/even numbers, multiplication tables) and prevent **infinite loops** (missing or unreachable exit condition).
* **Nested `for` Loops:** Inner loop completes all  iterations for every single iteration of the outer loop.

## 2. `while` Loops
* Best when the exact number of iterations is unknown ahead of time (e.g., user-input games):
```js
let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}
```

## 3. `break`, Looping Over Arrays & `for-of` Loops
* **`break` Keyword:** Exits the enclosing loop immediately (used in input loops like the *Favorite Movie* guessing game when the user enters `"quit"` or guesses right).
* **Loops with Arrays & Nested Arrays:**
  ```js
  let heroes = [["ironman", "spiderman"], ["batman", "flash"]];
  for (let i = 0; i < heroes.length; i++) {
    for (let j = 0; j < heroes[i].length; j++) {
      console.log(heroes[i][j]);
    }
  }
  ```
* **`for-of` & Nested `for-of` Loops:** Cleaner syntax when you only need values (not indices) from an iterable (arrays or strings):
  ```js
  for (let list of heroes) {
    for (let hero of list) {
      console.log(hero);
    }
  }
  ```
* **Todo App (Console-Only JS Pattern):** Runs an infinite `while (true)` loop reading `prompt()` commands (`"list"`, `"add"`, `"delete"`, `"quit"`), mutating a `todo` array with `.push()` and `.splice(idx, 1)`, and exiting on `"quit"` via `break`.

---

# Module 20: JavaScript (Part 5) — Object Literals & `Math`

## 1. JS Object Literals
* Used to store **keyed collections** and **complex entities**.
* Each entry is a **property**, written as a `(key, value)` pair inside `{ }`.
* Unlike arrays, objects have **no fixed order**—data is accessed by key name.

```js
// Basic Object Literal syntax
const student = {
  name: "Sagarika",
  age: 20,
  marks: 94.4
};

// Object containing an Array as a value
const post = {
  username: "@sagarika",
  content: "Module 20 complete",
  likes: 150,
  tags: ["#js", "#webdev", "#sprint"]
};
```

## 2. Getting Values
Two ways to read a property value:
* **Bracket notation:** `object_name["key"]` (required when the key is stored in a variable or is a number/special string).
* **Dot notation:** `object_name.key` (cleaner for normal keys).

```js
student["name"];  // "Sagarika"
student.marks;    // 94.4
post.tags[0];     // "#js"
```
*(Note: JS automatically converts all object keys into strings under the hood.)*

## 3. Add, Update & Delete Values
* **Update existing key:** `object_name.key = "new_val";` — the new value **can be a different data type** (e.g., changing a number to a string or array).
* **Add new key:** `object_name.new_key = "val";`
* **Delete key:** `delete object_name.key;`

```js
student.marks = "A+";       // Updated (number -> string, totally valid in JS)
student.city = "Raipur";    // Added new key-value pair
delete student.age;         // Removes the 'age' property completely
```

## 4. Nested Objects (Object of Objects)
Storing multiple objects as values inside a parent object *(use `const`/`let`, not `class`, since `class` is a reserved keyword in JS)*:

```js
const classInfo = {
  a: {
    grade: "A",
    age: 87
  },
  b: {
    grade: "B",
    age: 56
  }
};

classInfo.a.grade;  // "A"
classInfo.b.age;    // 56
```

## 5. Array of Objects
Storing multiple objects inside an array (standard format for APIs and databases):

```js
const students = [
  { name: "Aman", grade: "A+", city: "Delhi" },
  { name: "Shradha", grade: "A", city: "Pune" },
  { name: "Karan", grade: "O", city: "Mumbai" }
];

students[1].city;   // "Pune"
students[0].name;   // "Aman"
```

## 6. `Math` Object
Built-in JS object containing mathematical constants and helper functions.

**Properties (Constants):**
* `Math.PI` → `3.141592653589793`
* `Math.E` → `2.718281828459045`

**Commonly Used Methods:**
* `Math.abs(n)` → Returns absolute (positive) value (`Math.abs(-12)` → `12`)
* `Math.pow(a, b)` → Returns $a^b$ (`Math.pow(2, 4)` → `16`)
* `Math.floor(n)` → Rounds **down** to nearest integer (`Math.floor(5.9)` → `5`)
* `Math.ceil(n)` → Rounds **up** to nearest integer (`Math.ceil(5.1)` → `6`)
* `Math.random()` → Returns a random decimal in **`[0, 1)`** (`0` inclusive, `1` **never** included)

### Random Integers (4-Step Breakdown: `1` to `10`)
Since `Math.random()` only gives decimals between `0` and `0.999...`, convert it to a whole number in 4 steps:

```js
let step1 = Math.random();         // 1. Random decimal in [0, 1)  e.g., 0.734
let step2 = step1 * 10;            // 2. Scale by range size -> [0, 10)  e.g., 7.34
let step3 = Math.floor(step2);     // 3. Remove decimals -> integer 0 to 9  e.g., 7
let step4 = step3 + 1;             // 4. Shift start from 0 to 1 -> integer 1 to 10  e.g., 8

// One-line shortcut (1 to 10):
let num = Math.floor(Math.random() * 10) + 1;
```

### Custom Range Example (`20` to `25` inclusive)
General formula: `Math.floor(Math.random() * (max - min + 1)) + min`

* Between `20` and `25`, there are **6** possible integers (`20, 21, 22, 23, 24, 25`), so multiply by `6` (`25 - 20 + 1`) and add the starting value `20`:

```js
let rand20to25 = Math.floor(Math.random() * 6) + 20;
```


<!-- Guessing Game -->
const max = Number(prompt("Enter the max number:"));
const random = Math.floor(Math.random() * max) + 1;

let guess = prompt(`Guess a number between 1 and ${max} (or type "quit"):`);

while (true) {
  if (guess === "quit" || guess === null) {
    console.log("You quit the game. The number was:", random);
    break;
  }

  let guessNum = Number(guess);

  if (guessNum === random) {
    console.log("You are right! Congrats!! Random number was:", random);
    break;
  } else if (guessNum < random) {
    guess = prompt("Hint: Your guess was too SMALL. Try a larger number:");
  } else {
    guess = prompt("Hint: Your guess was too LARGE. Try a smaller number:");
  }
}