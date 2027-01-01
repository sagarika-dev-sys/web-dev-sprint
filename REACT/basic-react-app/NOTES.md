# 01 — React Basics & JSX

## What is React?
- **React** is a JavaScript library for building user interfaces (UI).
- Official docs: [react.dev](https://react.dev)

## JSX (JavaScript Extension Syntax)
- Lets us write **HTML-like markup directly inside JavaScript**.
- Under the hood, JSX is compiled into regular JavaScript calls.

### Writing Markup in JSX (3 Core Rules)
1. **Return a single root element** — wrap sibling tags inside a `<div>` or a Fragment (`<> ... </>`).
2. **Close all tags** — even self-closing ones like `<img />`, `<input />`, `<br />`, `<Product />`.
3. **camelCase most attributes** — e.g., `className` instead of `class`, `onClick` instead of `onclick`, `onSubmit` instead of `onsubmit`.

---

## Setting Up a Local Environment
**Create-React-App vs Vite:** Vite is faster for dev server startup and builds, so use Vite for new projects.

```bash
npm create vite@latest
npm run dev   # starts the local development server
```

## Understanding Vite Folder Structure
```text
basic-react-app/
├── node_modules/     # installed dependencies
├── public/           # static files served directly
├── src/
│   ├── assets/       # images, icons, local assets
│   ├── App.css       # styles for App component
│   ├── App.jsx       # main root component
│   ├── index.css     # global styles
│   └── main.jsx      # entry point (mounts App into index.html)
├── .eslintrc.cjs     # ESLint config (newer Vite templates use eslint.config.js)
├── .gitignore        # files excluded from Git
├── index.html        # single HTML shell containing <div id="root">
├── package-lock.json # exact dependency tree lockfile
├── package.json      # scripts and dependencies
├── README.md         # project docs
└── vite.config.js    # Vite configuration
```

---

## Our 1st Component
A **component** is a reusable, independent piece of UI code. Component names start with a **Capital letter**.

### Creating a Component
```jsx
function Title() {
  return (
    <h1>Hello World !</h1>
  );
}
```

### Rendering a Component
```jsx
<Title></Title>
// or self-closing:
<Title/>
```

---

## Import & Export

| Type | Export Syntax | Import Syntax | When to Use |
| --- | --- | --- | --- |
| **Default Export** | `export default Title;` | `import Title from "./Title.jsx";` | Exporting **one** main value from a file (you can rename it on import) |
| **Named Export** | `export { Title };` | `import { Title } from "./Title.jsx";` | Exporting **multiple** values from a file (must import with exact names inside `{ }`) |

```jsx
// Default
export default Title;
import Title from "./Title.jsx";

// Named
export { Title };
import { Title } from "./Title.jsx";
```

# 02 — Props & Events in React

## React Props
**Props** (properties) are the information you pass into a JSX tag / child component.

- Strings are passed in quotes: `title="phone"`
- Numbers, expressions, arrays, objects, and functions are passed in curly braces `{ }`: `price={40000}`

```jsx
// Parent
<Product title="phone" price="30k" />
<Product title="laptop" price={40000} />

// Child (destructured props)
export default function Product({ title, price }) {
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{price}</p>
    </div>
  );
}
```

## Passing Arrays & Objects to Props
Wrap JS arrays and objects inside curly braces `{ }`:

```jsx
// Array prop
<Product features={["fast", "reliable"]} />

// Object prop (outer {} = JSX expression, inner {} = JS object)
<Product features={{ a: "fast", b: "reliable" }} />
```

---

## Functions as Props
- In JavaScript, **functions are first-class objects**.
- They can be:
  - Passed as arguments to another function
  - Returned from a function
  - Assigned to a variable
- In React, this lets a parent pass a callback function down to a child component as a prop so the child can trigger updates in the parent.

---

## Events in React

### Handling Click Events
Pass the **function reference** (`onClick={doSomething}`), **not** the function call (`onClick={doSomething()}`), otherwise it executes immediately during render.

```jsx
function doSomething() {
  console.log("button was clicked");
}

export default function Button() {
  return (
    <div>
      <button onClick={doSomething}>Click me!</button>
    </div>
  );
}
```

### Event Object
Every event handler automatically receives an **Event object** (`event`). For forms, call `event.preventDefault()` to stop the browser's default page reload on submit.

```jsx
function handleFormSubmit(event) {
  event.preventDefault();
  console.log("form was submitted");
}

export default function Form() {
  return (
    <form onSubmit={handleFormSubmit}>
      <button>Submit</button>
    </form>
  );
}
```

# 03 — State, Hooks, Re-rendering & Closures

## Component Building Blocks (Component Types)
Core concepts inside every interactive React component:
- **Props** — read-only inputs passed from parent to child
- **State** — internal data owned by the component that can change
- **Events** — user interactions (`onClick`, `onChange`, `onSubmit`) that trigger logic/state updates

*(Conceptually, components are also grouped as stateless/presentational vs stateful/container, and modern React uses function components rather than older class components.)*

---

## State in React
- **State** is a built-in React mechanism used to store data or information about a component.
- A component's state can change over time; **whenever state changes, the component re-renders**.

## Hooks
- Introduced in **React 16.8**.
- Hooks let you use **state** and other React features inside function components **without writing a class**.

---

## `useState()` Hook
Lets you add a state variable to a component.

```jsx
const [state, setState] = useState(initialState);
```

`useState` returns an array with **exactly two values**:
1. **Current state** — matches `initialState` on the first render.
2. **`set` function** — updates the state to a new value and triggers a re-render.

---

## Re-render: How It Works
```jsx
import { useState } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);
  console.log("component is re-executed");
  console.log(`count = ${count}`);

  let incCount = () => {
    setCount(count + 1);
    console.log(`new value of count = ${count}`); // prints OLD value!
  };

  return (
    <div>
      <p>Count = {count}</p>
      <button onClick={incCount}>Increase Count</button>
    </div>
  );
}
```

**Why does `console.log` inside `incCount` print the old value?**
- Calling `setCount(...)` **schedules** a state update for the next render rather than mutating `count` instantaneously.
- Once React re-executes `Counter()`, `count` holds the updated value and the UI updates.

---

## Closures (JavaScript Concept Behind State)
A **closure** is a JavaScript feature where an **inner function remembers and has access to variables from its outer (enclosing) function**, even after the outer function has finished executing.

Normally, variables created inside a function stop existing once that function finishes—closures preserve the ones still referenced by the inner function.

```js
function outer() {
  var b = 10;
  function inner() {
    var a = 20;
    console.log(a + b); // accesses b from outer() -> 30
  }
  return inner;
}
```

---

## Callback in Updater Function
When the **next state depends on the current state**, pass an updater callback instead of relying on the captured `count` variable:

```jsx
const incCount = () => {
  setCount((currCount) => currCount + 1);
};
```

This avoids stale values from closures when multiple updates are queued in the same render cycle.

# 04 — Forms, Formik & `useEffect()`

## Forms in React (Controlled Components)
- In plain HTML, `<input>`, `<textarea>`, and `<select>` maintain their own internal state.
- In React, the standard pattern is **Controlled Components**: React state becomes the **"single source of truth"**.
- The input's `value` is tied to React state, and `onChange` updates that state.

## Handling Multiple Inputs
Instead of writing a separate handler for every input field, create one common `handleInputChange()` handler:

- `event.target.name` → which field changed
- `event.target.value` → new value typed in that field

```jsx
const handleInputChange = (event) => {
  let fieldName = event.target.name;
  let newValue = event.target.value;

  setFormData((currData) => ({
    ...currData,
    [fieldName]: newValue,
  }));
};
```

*(Make sure each `<input>` has a `name` attribute matching its key inside `formData`.)*

---

## Form Validations — Formik
Formik helps manage form state, submissions, and validations cleanly without repetitive boilerplate.

```bash
npm install formik
```

---

## `useEffect()` Hook
The Effect Hook lets you perform **side effects** in function components.

Common examples of side effects:
- **Data fetching / API calls** (asynchronous operations)
- **Setting up subscriptions** (or timers/event listeners)
- **Manually changing the DOM**

### Syntax & Example
```jsx
import { useState, useEffect } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);

  const incCount = () => {
    setCount((currCount) => currCount + 1);
  };

  useEffect(function sideEffect() {
    console.log("this is the side effect");
  });

  return (
    <div>
      <h3>Count = {count}</h3>
      <button onClick={incCount}>+1</button>
    </div>
  );
}
```

### Quick Reminder on Dependency Array (2nd Argument)
- `useEffect(fn)` → runs after **every** render (shown above).
- `useEffect(fn, [])` → runs **once** after the initial render (useful for initial API fetches).
- `useEffect(fn, [count])` → runs on mount and whenever `count` changes.

### Primary Use Cases
- API Calls
- Asynchronous Operations