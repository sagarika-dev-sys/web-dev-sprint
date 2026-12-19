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

---

# Module 21: JavaScript (Part 6) — Functions & Scope

## 1. Functions in JS
Reusable blocks of code designed to perform a specific task (built-in examples: `console.log("")`, `arr.push()`).

* **Function Definition** (telling JS what the function does):
  ```js
  function func_name() {
    // do something
  }

  function hello() {
    console.log("Hello!");
  }
  ```
* **Function Calling / Invocation** (actually running it):
  ```js
  hello(); // Output: Hello!
  ```

---

## 2. Functions with Arguments
**Parameters** are the placeholder variables listed in the definition; **arguments** are the actual values passed in during the call (order matters).

```js
function printInfo(name, age, grade) {
  console.log(`${name} is ${age} years old with grade ${grade}.`);
}

printInfo("Sagarika", 20, 8.55);
// Output: Sagarika is 20 years old with grade 8.55.
```

---

## 3. `return` Keyword
Sends a computed value back to where the function was called and **immediately stops** function execution (any line written after `return` never runs).

```js
function sum(a, b) {
  return a + b;
}

// Nested function call: inner sum(1, 2) returns 3 -> sum(3, 3) returns 6
console.log(sum(sum(1, 2), 3)); // Output: 6
```

---

## 4. Scope
Determines where variables are accessible in your code. A variable declared inside a function **cannot** be accessed outside it.

1. **Global Scope:** Declared outside all functions/blocks; accessible everywhere.
2. **Function Scope:** Declared inside a function; accessible only inside that function. If a local and global variable share the **same name**, the function prioritizes its own local variable.
   ```js
   let sum = 54; // Global scope

   function calSum(a, b) {
     let sum = a + b; // Function scope (separate from global sum)
     console.log(sum); // 3
   }

   calSum(1, 2);
   console.log(sum);   // 54 (global variable untouched)
   ```
3. **Block Scope:** Variables declared with `let` or `const` inside `{ }` (like `if`, `for`, or standalone blocks) cannot be accessed outside `{ }`. *(Note: `var` ignores block scope.)*
   ```js
   {
     let a = 10;
   }
   console.log(a); // ReferenceError: a is not defined
   ```
4. **Lexical Scope (Nested Functions):** An inner function can access variables declared in its outer parent function, **even if declared after the inner function is defined** (hoisting/lexical lookup). The reverse is **not** allowed (outer cannot access inner's variables).
   ```js
   function outerFunc() {
     let x = 5;
     let y = 6;
     function innerFunc() {
       console.log(x); // 5 (accessible via lexical scope)
     }
     innerFunc();
   }
   ```

### IMP Practice Question (Scope & Lexical Scope)
```js
let greet = "hello"; // Global scope

function changeGreet() {
  let greet = "namaste"; // Function scope
  console.log(greet);

  function innerGreet() {
    console.log(greet); // Lexical scope -> reads parent's "namaste"
  }
  // innerGreet(); <-- Notice this is NOT called in the original snippet!
}

console.log(greet);
changeGreet();
```
* **Output as written:**
  1. `"hello"` (from global `console.log(greet)`)
  2. `"namaste"` (from inside `changeGreet()`)
  * **Trap:** `innerGreet` is only *defined*, never *called*, so it prints nothing.
* **Output if `innerGreet()` IS called inside `changeGreet()`:**
  * Prints `"hello"`, `"namaste"`, `"namaste"`.
  * **Key Rule:** Lexical scope always resolves to the **nearest enclosing function variable** (`"namaste"`) rather than jumping out to the global variable (`"hello"`).

---

## 5. Function Expressions
Storing a (usually nameless/anonymous) function inside a variable. Because it behaves like a normal variable value, it can be reassigned or modified (if declared with `let`).

```js
let hello = function () {
  console.log("Hello");
};
hello(); // "Hello"

// Reassigning / modifying the function stored in the variable
hello = function () {
  console.log("Namaste");
};
hello(); // "Namaste"
```

---

## 6. Higher-Order Functions (HOF)
A function that does **one or both** of the following:

### (i) Takes one or more functions as arguments
```js
function multiGreet(func, count) {
  for (let i = 1; i <= count; i++) {
    func();
  }
}

let greet = function () {
  console.log("Hello");
};

multiGreet(greet, 2); // Prints "Hello" twice
```
> **Important Rule:** Pass the **function definition/reference** (`greet`), **NOT** `greet()`. Writing `multiGreet(greet(), 2)` executes `greet()` immediately and passes its return value (`undefined`) into `multiGreet`, causing a `TypeError`.

### (ii) Returns a function (Factory Pattern)
```js
function oddOrEvenFactory(request) {
  if (request === "odd") {
    return function (n) {
      console.log(n % 2 !== 0);
    };
  } else if (request === "even") {
    return function (n) {
      console.log(n % 2 === 0);
    };
  } else {
    console.log("Wrong request");
  }
}

let testOdd = oddOrEvenFactory("odd");
testOdd(5); // true
testOdd(4); // false
```

---

## 7. Methods
Functions defined as properties inside an object—representing **actions that can be performed on that object** (just like `Math.random()` or `arr.push()`).

```js
const calculator = {
  num: 55,
  add: function (a, b) {
    return a + b;
  },
  sub: function (a, b) {
    return a - b;
  },
  mul: function (a, b) {
    return a * b;
  },
  div: function (a, b) {
    return a / b;
  }
};

calculator.add(10, 5); // 15
calculator.div(20, 4); // 5
```

*(ES6 Shorthand — works identically without writing `: function`:)*
```js
const calculatorShort = {
  add(a, b) { return a + b; },
  sub(a, b) { return a - b; }
};
```

### Why `:` instead of `=` inside Objects? (Property vs. Variable)
* **`=` (Assignment Operator):** Used for standalone **variables** (`let add = function(a, b) { ... };`), where each statement ends with `;`.
* **`:` (Key–Value Separator):** Inside an **object literal `{ }`**, you are not creating standalone variables—you are mapping **property keys to values** (`key: value`), separated by commas `,`. Using `=` inside `{ }` throws a `SyntaxError`.

---

# Module 22: JavaScript (Part 7) — `this`, `try/catch`, Arrow Functions & Timers

## 1. `this` Keyword in JS
Refers to the **object that is currently executing** a piece of code. Inside an object's method, `this` lets the method access other properties of that same object.

```js
const student = {
  name: "Sagarika",
  eng: 95,
  math: 93,
  phy: 97,
  getAvg() {
    let avg = (this.eng + this.math + this.phy) / 3;
    console.log(`${this.name} got avg marks = ${avg}`);
  }
};

student.getAvg(); // Output: Sagarika got avg marks = 95
```

* **Why backticks `` ` `` and `${ }` are used (Template Literals):**
  * Wrapping a string in **backticks** (`` `...` ``, the key above `Tab`)—*not* single quotes `'...'`—activates a template literal.
  * **`${ }`** (dollar sign + **curly braces**, not parentheses) evaluates any JS variable or expression inside the string and inserts its value directly (cleaner than writing `this.name + " got avg marks = " + avg`).

---

## 2. Default `window` Object (Global `this`)
When `this` is used outside any object (or inside a standalone function in the browser console), it defaults to the browser's top-level **`window` object**.

* Every built-in browser function like `alert()`, `prompt()`, and `console.log()` is actually a method on `window`:
```js
function getThis() {
  console.log(this); // Logs: Window { ... }
}
getThis();

// These two lines do the exact same thing:
alert("Hello!");
window.alert("Hello!");
```

---

## 3. `try` & `catch` (Error Handling)
Prevents a runtime error from crashing the rest of your script:
* **`try`** wraps risky code that might throw an error.
* **`catch (err)`** runs *only* if an error occurs inside `try`, letting your program recover and continue.

```js
console.log("Start");

try {
  console.log(a); // 'a' is never declared -> throws ReferenceError
} catch (err) {
  console.log("Caught an error: variable 'a' is not defined.");
  console.log(err.message); // "a is not defined"
}

console.log("Program still continues cleanly!");
```

---

## 4. Arrow Functions & Implicit Return

### (i) Arrow Function Syntax
A shorter, cleaner way to write function expressions:
```js
const func = (arg1, arg2) => {
  // function body
};

const sum = (a, b) => {
  console.log(a + b);
};
```
*(Tip: If there is only **one** parameter, parentheses are optional: `n => { ... }`. If there are **zero** parameters, empty `()` is required.)*

### (ii) Implicit Return
When an arrow function only evaluates and returns a **single expression**, drop the `{ }` curly braces and the `return` keyword (optionally wrap the expression in `( )`):

```js
const cube = (n) => n * n * n;   // or: const cube = (n) => n ** 3;
const mul = (a, b) => (a * b);

console.log(cube(3)); // 27
console.log(mul(4, 5)); // 20
```
*(Note: Use `n ** 3` or `n * n * n` for cube—writing `n ** n ** n` computes $n^{(n^n)}$, which explodes fast!)*

---

## 5. `setTimeout(func, timeout)`
Schedules a callback function to run **once** after a specified delay in **milliseconds** (`1000 ms = 1 second`).

```js
console.log("Hi there!");

setTimeout(() => {
  console.log("Apna College"); // Runs LAST (after 4 seconds)
}, 4000);

console.log("Welcome to");
```
* **Output Order:**
  1. `Hi there!`
  2. `Welcome to`
  3. *(4-second pause)* → `Apna College`
* **Why:** JS does **not** freeze and wait at `setTimeout`. It hands the timer to the browser, immediately runs the remaining lines below it, and only executes the callback once the timer expires.

---

## 6. `setInterval(func, interval)` & `clearInterval(id)`
Runs a callback **repeatedly** every `interval` milliseconds forever until stopped. Each call returns a unique numeric **ID** used to stop that specific timer with `clearInterval(id)`.

```js
let id1 = setInterval(() => {
  console.log("Timer 1 (every 2s)");
}, 2000);

let id2 = setInterval(() => {
  console.log("Timer 2 (every 3s)");
}, 3000);

console.log("IDs:", id1, id2);
```
* **To stop in the browser console:** Type `clearInterval(id1)` to stop only Timer 1 while Timer 2 keeps running, then `clearInterval(id2)` to stop Timer 2.

---

## 7. `this` with Regular Functions vs. Arrow Functions (IMP)
This is the #1 rule that explains everything below:
* **Regular `function ()`:** `this` is determined at **call time** — it equals **whoever calls the function** (the object before the dot).
* **Arrow `() =>`:** Has **no `this` of its own** — it inherits **lexical `this`** from its **parent's scope** (where it was written).

```js
const student = {
  name: "sagarika",
  mark: 90,
  prop: this, // 1. Window object (global scope)

  getName: function () {
    console.log(this); // 2. student object
    return this.name;
  },

  getinfo1: function () {
    setTimeout(() => {
      console.log(this); // 3. student object
    }, 3000);
  },

  getinfo2: function () {
    setTimeout(function () {
      console.log(this); // 4. Window object
    }, 3000);
  }
};
```

### Line-by-Line Breakdown (Why Each Output Happens)
1. **`prop: this` → `Window`:** An object literal `{ }` does **not** create its own scope; `student` is defined in the global scope, so `this` here is `window`.
2. **`student.getName()` → `student`:** Regular function called via `student.getName()`. Caller = `student` → `this` is `student`.
3. **`student.getinfo1()` → `student`:**
   * Step A: You call `student.getinfo1()`, so inside `getinfo1`, `this` is **`student`**.
   * Step B: The `setTimeout` callback is an **arrow function** `() => {}`. Arrow functions ignore who calls them and just copy `this` from their enclosing parent (`getinfo1`), which is **`student`**.
4. **`student.getinfo2()` → `Window`:**
   * Step A: Inside `getinfo2`, `setTimeout` receives a **regular `function () {}`**.
   * Step B: After 3 seconds, `student` is no longer calling that inner function—the browser's **`window` object** (`window.setTimeout`) executes it. Because regular functions bind `this` to their caller, `this` becomes **`window`**.

   ---

# Module 23: JavaScript (Part 8) — Array Methods & ES6 Features

## Quick Cheat Sheet (Higher-Order Array Methods)
All of these take a **callback function** and automatically loop through the array without mutating the original:

| Method | What it does | What it returns |
| :--- | :--- | :--- |
| **`forEach`** | Runs a task on every element (e.g., printing) | `undefined` |
| **`map`** | Transforms every element | **New array** (exact same length) |
| **`filter`** | Keeps elements that pass a condition (`true`) | **New array** (same or shorter length) |
| **`every`** | Checks if **ALL** elements pass (like `&&`) | `true` or `false` |
| **`some`** | Checks if **AT LEAST ONE** passes (like `\|\|`) | `true` or `false` |
| **`reduce`** | Combines all elements into one result | **Single value** (number, string, object, etc.) |

---

## 1. `forEach`
Runs a callback once for each element. Use it when you only want to *do* something (like logging), not build a new array.

```js
let students = [
  { name: "Aman", marks: 95 },
  { name: "Sagarika", marks: 94.4 }
];

students.forEach((student) => {
  console.log(student.marks); // 95, 94.4
});
```

---

## 2. `map` & `filter`
* **`map` (Transform):** Whatever your callback `return`s becomes the new element at that same index.
* **`filter` (Select):** Your callback must return a boolean (`true` = keep, `false` = drop).

```js
let nums = [1, 2, 3, 4];

// map: double every number (same length: 4 -> 4)
let doubled = nums.map((el) => el * 2);         // [2, 4, 6, 8]

// filter: keep only even numbers (shorter: 4 -> 2)
let evens = nums.filter((el) => el % 2 === 0);  // [2, 4]
```

---

## 3. `every` & `some`
*(Note: The lecture title says "Sum", but the JS method is **`some()`**.)*

```js
// every -> Logical AND (every single element must be true)
[2, 4, 6].every((el) => el % 2 === 0); // true
[2, 4, 5].every((el) => el % 2 === 0); // false

// some -> Logical OR (at least one element must be true)
[1, 3, 4].some((el) => el % 2 === 0);  // true
[1, 3, 5].some((el) => el % 2 === 0);  // false
```

---

## 4. `reduce` & Finding Maximum in an Array
Reduces an entire array down to **one single value** using two parameters:
* **`acc` (accumulator):** Carries the running result from the previous step.
* **`el` (current element):** The current item being visited.

```js
let nums = [1, 2, 3, 4];
let total = nums.reduce((acc, el) => acc + el);
console.log(total); // 10
```
**Dry Run:**
1. `acc = 1, el = 2` → returns `3`
2. `acc = 3, el = 3` → returns `6`
3. `acc = 6, el = 4` → returns `10` *(final answer)*

### Maximum in Array (Classic `reduce` Pattern)
```js
let arr = [1, 4, 2, 5, 6, 7, 2, 9, 2];

let max = arr.reduce((maxVal, el) => {
  if (el > maxVal) {
    return el;
  } else {
    return maxVal;
  }
});
console.log(max); // 9
```
*(Practice Q patterns from this module: check if all numbers are multiples of 10 with `arr.every(el => el % 10 === 0)`, and find the minimum by flipping `el < minVal` in `reduce`.)*

---

## 5. Default Parameters
Assigns a fallback value to a parameter if no argument (or `undefined`) is passed.

```js
function sum(a, b = 2) {
  return a + b;
}

sum(5, 3); // 8 (overrides default)
sum(5);    // 7 (b defaults to 2)
```
> **Gotcha:** Always place default parameters **at the end**. Writing `function sum(a = 2, b)` and calling `sum(5)` assigns `a = 5` and `b = undefined` → returns `NaN`.

---

## 6. Spread (`...`) — Unpacking Values
Expands an iterable (array, string, or object) into **individual elements**.

```js
// 1. Passing array elements as separate arguments
let nums = [1, 5, 2, 9];
console.log(Math.min(...nums)); // 1 (same as Math.min(1, 5, 2, 9))
console.log(..."hello");        // h e l l o

// 2. Spread with Array Literals (copying & merging without shared references)
let copy = [...nums];               // Independent copy
let chars = [..."hello"];           // ['h', 'e', 'l', 'l', 'o']
let merged = [...[1, 3], ...[2, 4]]; // [1, 3, 2, 4]

// 3. Spread with Object Literals (copying & adding/overriding properties)
const data = { email: "a@b.com", pass: "123" };
const dataCopy = { ...data, id: 101, country: "India" };

// Bonus quirk: Spreading an array into an object uses indices as keys
const objFromArr = { ...[10, 20, 30] }; // { 0: 10, 1: 20, 2: 30 }
```

---

## 7. Rest (`...`) — Packing Values
The **exact opposite** of Spread: uses the same `...` syntax inside a **function's parameter list** to collect any number of arguments into a **real array**.

```js
function sum(...args) {
  return args.reduce((acc, el) => acc + el);
}

sum(1, 2, 3, 4); // 10

// Mixing normal params with rest (rest MUST be last)
function min(msg, ...args) {
  console.log(msg);
  return args.reduce((minVal, el) => (el < minVal ? el : minVal));
}
min("Smallest:", 10, 4, 22); // Smallest: \n 4
```
* **Why use `...args` instead of the built-in `arguments` keyword?** `arguments` is only an *array-like collection*—calling `arguments.reduce()` or `arguments.push()` throws an error, whereas `...args` is a true JS array.

> **Spread vs. Rest shortcut:**
> * **`...` in a function call / array / object** = **Spread** (breaks apart).
> * **`...` in function parameters / destructuring** = **Rest** (gathers together).

---

## 8. Destructuring (Arrays & Objects)
Unpacks values from arrays or properties from objects directly into separate variables in one clean line.

### (i) Array Destructuring (Matches by **position**)
```js
let names = ["tony", "bruce", "peter", "steve", "abc"];

let [winner, runnerUp, ...others] = names;
console.log(winner);   // "tony"
console.log(runnerUp); // "bruce"
console.log(others);   // ["peter", "steve", "abc"]
```

### (ii) Object Destructuring (Matches by **key name**)
```js
const student = {
  name: "Sagarika",
  age: 20,
  username: "sagarika_dev",
  password: "secret"
};

// 1. Basic (variable names must match exact keys)
let { name, age } = student;

// 2. Renaming + Default Value (key: newVarName = fallback)
let { username: user, city = "Raipur" } = student;

console.log(user); // "sagarika_dev" (Note: 'username' is NOT created as a variable)
console.log(city); // "Raipur" (used fallback since 'city' wasn't in student)
```

---

# Module 24: JavaScript (Part 9) — DOM (Document Object Model)

## 1. What is the DOM?
* **DOM (Document Object Model)** represents an HTML webpage as a **logical tree of nodes**, where **every HTML element becomes a JavaScript Object** (`HTML element -> JS Object`).
* Because every tag is exposed as a JS object with properties and methods, JavaScript can dynamically read, change, add, or delete webpage content and styles.

### HTML-to-DOM Tree Representation
```html
<body>
  <div>
    <h1>Todo</h1>
  </div>
  <ul>
    <li>Eat</li>
    <li>Code</li>
    <li>Sleep</li>
  </ul>
</body>
```

```text
          (document)  <-- root node
              |
            (body)    <-- node
           /      \
        (div)     (ul) <-- nodes
          |      /  |  \
        (h1)  (li)(li)(li)
       "Todo" "Eat""Code""Sleep"
```

### Steps to Temporarily Change `innerText` via Browser Console
1. Open your webpage in Chrome and press **`Ctrl + Shift + J`** to open the Console.
2. Run **`console.dir(document)`** to inspect the `document` as an expandable JS object (not HTML markup).
3. Expand **`all`** (or run `console.dir(document.all)`) to find the index of your target element (e.g., an `<h1>` at index `8`).
4. Modify its property directly in the console:
   ```js
   document.all[8].innerText = "Peter Parker";
   ```
5. The page updates immediately—but the change is **temporary** (stored only in browser memory). Refreshing the page reloads the original `.html` file.

---

## 2. Selecting Elements by ID (`getElementById`)
Returns the **single element object** matching the ID, or **`null`** if no element has that ID.

```js
// Console / JS syntax (no '#' needed)
let mainImg = document.getElementById("mainImg");
console.dir(mainImg);          // Inspect all object properties (src, tagName, id, etc.)
mainImg.src = "assets/new.jpg"; // Change image directly
```

---

## 3. Selecting by Class Name (`getElementsByClassName`)
*(Note the plural **`Elements`**.)* Returns an **`HTMLCollection`** (an array-like list of matching elements).
* **Key difference from `getElementById`:** If the class does not exist, it **never returns `null`**—it returns an **empty `HTMLCollection []`**.

```js
// Example: Changing all gallery images to a single common image URL
let smallImages = document.getElementsByClassName("oldImg");

for (let i = 0; i < smallImages.length; i++) {
  smallImages[i].src = "assets/spiderman_img.png";
  console.log(`Image ${i} updated`);
}
```

---

## 4. Selecting by Tag Name (`getElementsByTagName`)
Returns an **`HTMLCollection`** of all elements matching that HTML tag (or an empty `HTMLCollection []` if none exist).

```js
let paragraphs = document.getElementsByTagName("p");
paragraphs[0].innerText = "Updated first paragraph";
```

---

## 5. Query Selectors (Most Used in Modern JS)
Accepts **any valid CSS selector** string (`tag`, `#id`, `.class`, `div a`, etc.):

```js
// 1. Selects the 1st matching <p> element (tag selector)
document.querySelector("p");

// 2. Selects the 1st element with id="myId"
document.querySelector("#myId");

// 3. Selects the 1st element with class="myClassName"
document.querySelector(".myClassName");

// 4. Selects ALL <p> elements -> returns a NodeList (supports .forEach())
document.querySelectorAll("p");
```

---

## 6. Setting Content in Objects (`innerText` vs `textContent` vs `innerHTML`)

| Property | What it reads / displays | Renders HTML tags? |
| :--- | :--- | :---: |
| **`innerText`** | Only the **visible text** shown on screen (ignores elements hidden with `display: none`). | No (plain text) |
| **`textContent`** | **All raw text** inside the node, including hidden elements and exact source-file line breaks/spacing. | No (plain text) |
| **`innerHTML`** | The **full HTML markup** inside the element (including nested `<b>`, `<i>`, `<u>`, `<a>` tags). | **Yes** |

```js
let heading = document.querySelector("h1");
heading.innerText = "Spider Man";                 // Plain visible text
heading.innerHTML = "<u>Spider Man</u>";          // Renders underlined heading
heading.innerHTML = `<i>${heading.innerText}</i>`; // Wrap existing text in <i>
```

---

## 7. Manipulating Attributes (`getAttribute` & `setAttribute`)
*(Note: **singular** `Attribute`, not `Attributes`.)* Used to read or overwrite HTML attributes like `id`, `class`, `src`, `href`, `placeholder`.

```js
let img = document.querySelector("img");

img.getAttribute("id");              // Reads current id (e.g., "mainImg")
img.setAttribute("id", "spiderImg"); // Overwrites id to "spiderImg"
img.setAttribute("src", "assets/creation_3.jpeg");
```
> **Gotcha:** `setAttribute("class", "newClass")` wipes out all previously applied classes on that element—use `classList` instead when managing CSS classes.

---

## 8. Manipulating Style (`style` & `classList`)
* **Inline Styles (`obj.style`):** Uses **camelCase** for multi-word CSS properties (`backgroundColor`, `fontSize`). Only reads/writes *inline* styles, not external CSS file rules.
  ```js
  heading.style.color = "purple";
  heading.style.backgroundColor = "yellow";
  ```
* **`classList` (Preferred Way):** Cleanly toggles pre-defined CSS classes without wiping existing ones:
  ```js
  let box = document.querySelector(".box");

  box.classList.add("green");      // Adds class "green"
  box.classList.remove("green");   // Removes class "green"
  box.classList.contains("green"); // Returns true or false
  box.classList.toggle("green");   // Adds if absent, removes if present (returns boolean)
  ```

---

## 9. Navigation on Page (DOM Traversal)
Move between related nodes without re-querying the entire document:

```js
let ul = document.querySelector("ul");

ul.parentElement;           // Direct parent node (e.g., <body> or <div class="box">)
ul.children;                // HTMLCollection of all direct child elements (<li>s)
ul.childElementCount;       // Number of direct child elements (e.g., 3)

let midLi = ul.children[1];
midLi.previousElementSibling; // Previous sibling element (1st <li>)
midLi.nextElementSibling;     // Next sibling element (3rd <li>)
```

---

## 10. Adding Elements on Page (Elaborative Reference)

### Step 0: Always Create the Element First
Creating an element only stores it in JS memory—it will **not** appear on the webpage until you attach it to the DOM using one of the 4 methods below:

```js
let newP = document.createElement("p");
newP.innerText = "Hi, I am a new paragraph!";

let btn = document.createElement("button");
btn.innerText = "Click Me";

let box = document.querySelector(".box");
```

### (i) `parent.appendChild(element)`
* Inserts a **single DOM node/element** as the **last child** inside `parent`.
* **Limitation:** Accepts **only a Node object** (passing a plain string like `box.appendChild("hello")` throws a `TypeError`).
```js
box.appendChild(newP); // Adds <p> at the end inside .box
```

### (ii) `parent.append(elementOrString, ...)`
* Modern, more flexible version of `appendChild`. Inserts at the **end** inside `parent`.
* **Key Upgrade:** Accepts **DOM elements, plain text strings, or multiple items at once**.
```js
newP.append(" — extra text added!"); // Appends plain text directly into <p>
box.append(newP, btn);               // Appends both elements at the end of .box
```

### (iii) `parent.prepend(elementOrString, ...)`
* Same flexible syntax as `append()`, except it inserts at the **very beginning (first child)** inside `parent`.
```js
box.prepend(newP); // Adds <p> as the FIRST element inside .box
```

### (iv) `target.insertAdjacentElement(where, element)`
* Gives exact surgical control over **where** to insert `element` relative to an existing `target` element.
* **`where` accepts 4 exact string positions:**
  1. `"beforebegin"` — **Outside**, right *before* the target's opening tag.
  2. `"afterbegin"` — **Inside**, right *after* the target's opening tag (becomes first child).
  3. `"beforeend"` — **Inside**, right *before* the target's closing tag (becomes last child).
  4. `"afterend"` — **Outside**, right *after* the target's closing tag.

```html
<!-- "beforebegin" -->
<p id="target">
  <!-- "afterbegin" -->
  Existing paragraph text
  <!-- "beforeend" -->
</p>
<!-- "afterend" -->
```

```js
let p = document.querySelector("p");

p.insertAdjacentElement("beforebegin", btn); // Places button right BEFORE <p>
p.insertAdjacentElement("afterbegin", btn);  // Places button at the START inside <p>
```
*(Note: If you re-insert the **same** `btn` element object a second time, JS **moves** it from its previous spot rather than cloning it.)*

---

## 11. Removing Elements from Page

### (i) `parent.removeChild(element)` (Older Way)
Requires selecting **both** the parent and the child you want to delete:
```js
let body = document.querySelector("body");
body.removeChild(btn);
```

### (ii) `element.remove()` (Modern Way — Preferred)
Deletes the element directly without needing a reference to its parent:
```js
btn.remove();
```

## 3. Mini-Project: Simon Says Game
Core files: `simon.html`, `simon.css`, `simon.js`

### Game State & Flow
1. **State:** `gameSeq` (computer sequence), `userSeq` (player clicks for current level), `started` (lock flag so keypress doesn't restart mid-game), `level`, `score`, `maxScore`.
2. **Start:** `keypress` listener triggers `levelup()` only when `started === false`.
3. **Level Loop:** Clear `userSeq = []`, increment `level`, pick a random color from `btns`, push to `gameSeq`, and flash that button with a temporary CSS class + `setTimeout`.
4. **Validation:** Each button click flashes, pushes its `id` to `userSeq`, and calls `checkAns(userSeq.length - 1)`.
   * Match + lengths equal → add `level` to `score`, update `maxScore` + `<h3>`, then schedule `levelup()` after a short delay.
   * Mismatch → show Game Over in `<h2>`, briefly flash `.gameover` on `body`, and call `reset()` (keeping `maxScore` intact).

### Key Bugs Hit & Lessons Learned
* **`Math.random` vs. `Math.random()`:** Missing `()` multiplies the function itself by a number → `NaN` → `btns[NaN]` is `undefined` → `querySelector(".undefined")` is `null` → `classList` throws a `TypeError`. Also multiply by `4` (or `btns.length`), not `3`, so index `3` (`"purple"`) can be picked.
* **`querySelector` vs. `querySelectorAll`:** Selecting `.btn` with `querySelector` returns one element, so `for...of` crashes (`not iterable`).
* **Case sensitivity (`userseq` vs. `userSeq`):** Non-strict JS silently created a separate global `userseq` variable instead of resetting/checking `userSeq`, preventing `levelup()` from firing.
* **Array comparison:** `gameSeq === userSeq` compares memory references (always `false` for separate arrays), so compare index-by-index inside `checkAns(idx)`.
* **Checking the right index:** Pass `userSeq.length - 1`, not `level - 1`, so early clicks on Level 2+ compare against the matching position instead of `undefined`.
* **Loop scope & `this`:** Use `for (let btn of allbtns)` so `btn` doesn't leak globally, and read the clicked button via `this` inside `btnpress()` (plus guard clicks before game start with `if (!started) return;`).
* **Live high score:** Update `highestScore.innerText` right after `maxScore = Math.max(score, maxScore)` instead of waiting for `levelup()`'s `setTimeout`. 
# Module 27 — Async JavaScript & Promises

> Runnable demos for every topic below are in `examples.js` (uncomment one section at a time).

## 1. Call Stack
* Tracks **which function is running** and **where to return** when it finishes.
* **LIFO** (*Last In, First Out*): global file sits at the bottom as `(anonymous)`; each function call pushes a frame on top and pops off on return.
* **DevTools tip:** Use breakpoints or `debugger;` in **Sources** tab; `F11` (Step Into) watches frames push/pop; clicking a lower frame shows its local `Scope` and caller line.
* **Stack Overflow:** Unbounded recursion fills the stack → `RangeError: Maximum call stack size exceeded`.

## 2. Single-Threaded JS & Async Behavior (Interview Answer)
* **JS engine** (e.g., V8) is **single-threaded & synchronous** — only **one Call Stack**, executes one instruction at a time.
* **Why JS appears asynchronous** (via the **Runtime Environment**, not the JS thread):
  1. **Web APIs (browser) / `libuv` (Node.js):** Handles timers, network (`fetch`), DOM events, and I/O outside the Call Stack.
  2. **Microtask Queue (high priority):** Promise `.then()` / `.catch()` / `.finally()`, `async`/`await` continuations, `queueMicrotask`.
  3. **Macrotask / Callback Queue (lower priority):** `setTimeout`, `setInterval`, DOM callbacks, I/O callbacks.
  4. **Event Loop:** Whenever the Call Stack is empty, it drains **all microtasks first**, then moves the next macrotask onto the stack.
* **Gotcha:** `setTimeout(fn, 0)` is a *minimum* delay, not instant—it still waits for the Call Stack and Microtask Queue to clear.
* **Execution order rule:** Synchronous code → Microtasks (Promises) → Macrotasks (`setTimeout`).

## 3. Callback Hell (Pyramid of Doom)
* Sequential async steps written as nested callbacks drift sideways and become hard to read/debug (e.g., nested `changeColor()`).
* **Problems:**
  * Deep indentation & poor readability
  * Repeated error handling at every nesting level
  * **Inversion of Control:** handing your callback to another function and trusting it executes once, in order, with valid args
* **How to prevent it:**
  1. **Promises & chaining** (`.then()` / `.catch()`)
  2. **`async` / `await`** with `try` / `catch` (Module 28)
  3. **Named helper functions** (reduces indentation slightly; Promises / `async`-`await` are standard)

## 4. Promises (`resolve`, `reject`, `.then()`, `.catch()`)
* **Definition:** A Promise is an **object** representing the eventual completion (fulfillment) or failure (rejection) of an async operation and its resulting value.
* **Executor:** `new Promise((resolve, reject) => { ... })` — parameter names can vary (e.g., `success`, `failure`), but `(resolve, reject)` is standard.
* **3 States (immutable once settled):**
  * `pending` → operation in progress (`[[PromiseResult]]: undefined`)
  * `fulfilled` → `resolve(value)` called (`[[PromiseResult]]: value`)
  * `rejected` → `reject(error)` called (`[[PromiseResult]]: error`)
* **Consumers:**
  * `.then((result) => ...)` → runs when `fulfilled`
  * `.catch((error) => ...)` → runs when `rejected`
* **Gotcha:** Calling `resolve()` / `reject()` does **not** exit the function like `return` — code below it still runs unless placed earlier or paired with `return`.

```js
new Promise((resolve, reject) => { /* async work */ })
  .then((result) => { /* success */ })
  .catch((error) => { /* failure */ });
```

## 5. Promise Chaining vs. Callback Hell
* **Rule:** Return the next Promise inside `.then()` so the following `.then()` waits for it. Missing `return` breaks the chain and runs the next `.then()` immediately with `undefined`.

| Aspect | Callback Hell | Promise Chaining |
| :--- | :--- | :--- |
| **Structure** | Deeply nested sideways | Flat, vertical top-to-bottom |
| **Error handling** | Separate failure handler per level | Single `.catch()` catches any rejection above |
| **Trust / Control** | Inversion of Control | Settles once; handlers guaranteed via microtask queue |
| **Data passing** | Extra wrapper params at each level | Returned values flow cleanly to next `.then(result)` |
| **Optimization nuance** | Slightly less object allocation | Optimizes **readability, maintainability & error flow**, not raw CPU speed (minor microtask overhead) |

## 6. Resolving / Rejecting With Data & Console Inspection
* Always pass a value/message into `resolve(data)` and `reject(err)` — calling `resolve()` / `reject()` empty delivers `undefined` to `.then(result)` / `.catch(error)`.
* **Inspecting state in Console (`changeColor`):**
  * `let req = changeColor("red", 9000);` → checked immediately: `[[PromiseState]]: "pending"`, `[[PromiseResult]]: undefined`.
  * Checked after 9s (or using `1000`ms after 1s): `[[PromiseState]]: "fulfilled"`, `[[PromiseResult]]: "color changed"`.
  * Once settled (`fulfilled` / `rejected`), `req` stays in that state permanently.
* **Chain pattern:** Replace nested `changeColor("red", 1000, () => changeColor(...))` with `.then(() => return changeColor(...))` + a single `.catch()` at the end.

# Module 28 — Async/Await, JSON, APIs & `fetch`

> Runnable demos (continuing from Section 20) are in `examples.js` — uncomment one section at a time.

## 1. `async` Keyword
* Declaring a function `async` **always makes it return a Promise** (even if it returns a plain value).
  * `return value` → returns a **fulfilled** Promise resolved with `value`.
  * `throw err` → returns a **rejected** Promise rejected with `err` (exits immediately; code below `throw` is unreachable).
* Consumed with `.then()` / `.catch()` or `await`.

## 2. `await` Keyword
* Pauses execution **of its surrounding `async` function** (without blocking the rest of the browser/Call Stack) until the awaited Promise settles (`fulfilled` or `rejected`).
* Valid inside `async` functions (and at the top level of ES modules).
* Flattens Promise chains so sequential async steps read top-to-bottom like synchronous code.
* **Gotcha:** Forgetting `await` fires the Promise in the background—subsequent code won't wait, and `try / catch` won't catch its rejection.

## 3. Handling Rejections (`try` / `catch`)
* Wrap `await` calls inside `try { ... } catch (err) { ... }`:
  * If any awaited Promise rejects, execution jumps straight to `catch (err)` and skips the remaining lines in `try`.
* **Gotcha:** Calling `reject()` does not stop a Promise executor callback—use `return reject(...)` so code below it (like DOM edits) doesn't still run.

## 4. What Is an API? (Interview-Accurate Theory)
* **Analogy (intuition only):** User (client) → Waiter (**API**) → Kitchen (server/database).
* **Interview definition:** An **API (Application Programming Interface)** is a defined contract (set of rules, endpoints, and data formats) that allows two software systems to communicate without exposing each other's internal implementation.
* **Web API (commonly REST over HTTP/HTTPS):**
  * Exposes URLs called **endpoints** (e.g., `https://catfact.ninja/fact`).
  * A **client** sends an **HTTP request** (method + URL + optional headers/body) to the endpoint.
  * The **server** processes the request and sends back an **HTTP response** (status code + headers + payload, commonly **JSON**, though XML, HTML, or plain text are also valid).
  * Promotes **decoupling**: frontend, mobile apps, and external services can share the same backend API.

## 5. JSON (JavaScript Object Notation)
* **Language-independent** lightweight text format for exchanging/storing structured data (not exclusive to JS—used by Python, Java, C++, Go, etc.).
* **Syntax rules (stricter than JS objects):**
  * Keys **must** be wrapped in **double quotes** (`"fact"`).
  * Valid value types: `string`, `number`, `object`, `array`, `boolean`, `null`.
  * **Invalid** in JSON: `undefined`, functions, comments, single-quoted strings, trailing commas.
* **Docs & validation:** `www.json.org` (spec reference) + JSON validators (e.g., JSONLint or VS Code built-in syntax highlighting).

## 6. Accessing JSON Data in JS
* `JSON.parse(jsonString)` → parses a JSON **string** into a usable **JS object/value**.
* `JSON.stringify(jsObj)` → converts a **JS object/value** into a JSON **string** (e.g., before sending in a request body or saving to `localStorage`).

## 7. API Testing Tools
* **Hoppscotch:** Lightweight, open-source, runs directly in the browser (no installation needed for basic testing).
* **Postman:** Feature-rich industry standard (teams, workspaces, automated test scripts); desktop app requires installation (also offers a web version).

## 8. AJAX (Asynchronous JavaScript and XML)
* Technique for sending HTTP requests in the background and updating part of a webpage **without reloading the entire page**.
* Historical name keeps **"XML"**, though modern apps typically exchange **JSON** instead.
* Flow: Client triggers async request → API/Server responds → JS updates DOM dynamically.

## 9. HTTP Verbs (Request Methods)
| Verb | Purpose | Example |
| :--- | :--- | :--- |
| **`GET`** | Retrieve/read data (current focus) | Fetch cat fact or list of users |
| **`POST`** | Create/submit new data | Register user or create a post |
| **`PUT` / `PATCH`** | Replace / partially update existing data | Edit profile details |
| **`DELETE`** | Remove data | Delete a comment or record |

## 10. HTTP Status Codes
Grouped by first digit: `2xx` Success, `3xx` Redirect, `4xx` Client Error, `5xx` Server Error.

| Code | Meaning | Typical Cause |
| :--- | :--- | :--- |
| **`200`** | **OK** | Request succeeded |
| **`201`** | **Created** | Resource created successfully (`POST`) |
| **`400`** | **Bad Request** | Malformed syntax / invalid input from client |
| **`401` / `403`** | **Unauthorized / Forbidden** | Missing login / lacks permission |
| **`404`** | **Not Found** | Endpoint or requested resource doesn't exist |
| **`500`** | **Internal Server Error** | Unhandled crash or bug on the server |

## 11. Query Strings (Adding Info in URLs)
* Key–value pairs appended after `?`, joined with `&`:
  `https://example.com/search?q=dogs&page=2`
* In **Hoppscotch**, query pairs appear in the **Parameters** tab and automatically sync with the URL bar.
* **Unknown query params:** Many public APIs (like `catfact.ninja`) simply ignore unrecognized query keys, so the status stays `200 OK`—though stricter APIs with input validation may return `400 Bad Request`.

## 12. HTTP Headers
* Key–value **metadata** attached to HTTP requests and responses (extra context beyond the body).
* Common headers:
  * `Accept`: response format the client wants (e.g., `application/json`)
  * `Content-Type`: format of the sent body (e.g., `application/json`)
  * `Authorization`: API keys or tokens (e.g., `Bearer <token>`)
  * `User-Agent`: identifies client software/browser
* In Hoppscotch, set and inspect headers under the **Headers** tab.

## 13. First API Request with `fetch()`
* `fetch(url)` sends an HTTP request (`GET` by default) and returns a **Promise** resolving to a `Response` object (`res`).
* **`res.json()`** reads the response body stream and returns a **second Promise** resolving to parsed JS data (so you chain two `.then()`s or use two `await`s).
* **Important interview gotcha:** `fetch()` typically rejects on **network/CORS failures**, **not** on `404` or `500` HTTP responses—check `res.ok` in production code.
* **Execution order:** Code outside the `.then()` chain (e.g., `console.log("hello!!")`) runs **immediately** before the API response arrives; code *after* `await` inside an `async` function (e.g., `console.log("bye!!")`) waits until the awaited calls finish or jump to `catch`.

# Module 30 — Terminal & Shell Basics

> Practice shell on Windows: **Git Bash** (inside VS Code terminal) so Unix/Linux commands match course demos.

## 1. Key Terms (Command Line, Terminal, Console, Shell)

| Term | Slide Definition | Quick Clarification |
| :--- | :--- | :--- |
| **Command Line** | Any interface used by entering textual commands (gen. Windows-centric) | Term applies across all OSes (often called **CLI**) |
| **Terminal** | A type of command line (gen. Mac-centric) | The app/window that runs the shell (e.g., macOS Terminal, Windows Terminal) |
| **Console** | A command-line interface used to work with your computer | Often used interchangeably with terminal; in web dev, also refers to DevTools Console |
| **Shell** | A program running inside the terminal | Interprets typed commands and talks to the OS |
| **Bash** | A popular shell on macOS / Linux | Standard default on most Linux distros; provided on Windows via **Git Bash** |
| **Z-Shell (`zsh`)** | Another shell (default) | Default shell on modern macOS |

## 2. Navigation & Paths

* **Absolute Path:** Full path starting from the root directory `/` (or home shortcut `~`), works from anywhere.
  * Example (Git Bash): `cd /c/Users/hp/Documents` or `cd ~/Documents`
* **Relative Path:** Path starting from your **current working directory** (no leading `/` or `~`).
  * Example: `cd Documents`, `cd ./03-javascript`, `cd ../css`

| Shortcut | Meaning | Example |
| :--- | :--- | :--- |
| `/` | Root directory (top of filesystem) | `cd /` |
| `~` | Home directory (`/c/Users/hp` in Git Bash) | `cd ~` |
| `.` | Current directory | `cd .` / `ls ./src` |
| `..` | Parent directory (one folder up) | `cd ..` / `cd ../..` |

* **Helpful basics:** `pwd` (print current path), `ls` (list items), `mkdir <name>` (create folder), `clear` (clear screen).

## 3. Flags & Manual Commands
* **Flags:** Short (`-a`, `-l`) or long (`--help`) options passed after a command (separated by a space) to modify its behavior.
* **Getting help on a command:**
  * Linux / macOS: `man ls` (opens the full manual page; press `q` to quit)
  * **Git Bash (Windows):** `man` is typically not installed — use **`ls --help`** (works as `<command> --help` for most tools)
* **Common `ls` flags:**
  * `ls -l` — long listing (permissions, owner, size, modified date)
  * `ls -a` — show **all** items, including hidden dotfiles (e.g., `.git`, `.env`)
  * `ls -la` — combine both flags (long listing + hidden files)

## 4. Creating Files
* `touch <filename>` — creates a new empty file (or updates its modified timestamp if it already exists).
  * Multiple at once: `touch index.html style.css app.js`

## 5. Deleting Files & Folders
* `rm <file>` — removes one or more **files**.
* `rmdir <folder>` — removes an **empty** folder only (fails if anything is inside).
* `rm -rf <folder>` — removes a folder **and everything inside it** (`-r` = recursive, `-f` = force without confirmation prompts).
* **Warning:** Terminal deletion bypasses the Recycle Bin — verify the current directory with `pwd` and `ls` before using `rm -rf`.