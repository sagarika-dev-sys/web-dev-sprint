# Module 32 — Backend 1: Node.js

## 1. What is Node.js?
* **Node.js** is a **JavaScript runtime environment** used for server-side programming (running JS outside the browser).
* It is **not** a programming language, library, or framework.
* **Node REPL vs. Git Bash:**
  * Typing `node` at the Git Bash `$` prompt enters the interactive JS REPL (`>`), where shell commands like `ls` or `node script.js` do not work.
  * Exit the REPL back to `$` using `.exit` or pressing `Ctrl + C` twice.
  * Run a JS file from Git Bash (`$`): `node script.js`

## 2. The `process` Object & `process.argv`
* **`process`** provides information about and control over the running Node.js process.
* **`process.argv`** returns an array of command-line arguments passed when launching Node:
  * `process.argv[0]` → path to the Node executable (`node.exe`)
  * `process.argv[1]` → path to the current JS file (`script.js`)
  * `process.argv[2...]` → custom arguments passed by the user

```js
let args = process.argv.slice(2); // skips node path and script path
for (let i = 0; i < args.length; i++) {
  console.log("hello to", args[i]);
}
```

## 3. Sharing Code (CommonJS: `module.exports` & `require`)
* **`require()`** — built-in function to include external modules from separate files or packages.
* **`module.exports`** — special object returned when another file calls `require()` on that module.

### Three Valid Export Styles (`math.js`)

```js
const sum = (a, b) => a + b;
const mul = (a, b) => a * b;
const g = 9.8;

// Style 1: Assign an object to module.exports
module.exports = { sum, mul, g };

// Style 2: Attach properties directly on module.exports
module.exports.sum = (a, b) => a + b;
module.exports.mul = (a, b) => a * b;
module.exports.g = 9.8;

// Style 3: Shorthand using exports (works for BOTH functions and primitives)
exports.sum = (a, b) => a + b;
exports.mul = (a, b) => a * b;
exports.g = 9.8;
```

* **`exports` rule:** `exports` starts as a reference to `module.exports`. Adding properties (`exports.sum = ...`, `exports.g = 9.8`) works for **any type**. Reassigning it directly (`exports = 123` or `exports = { sum, g }`) breaks that link and exports `{}` instead—always use `module.exports = ...` when reassigning.

### Requiring a Directory
* Calling `require("./fruits")` makes Node load **`./fruits/index.js`** automatically and return whatever `index.js` exports (e.g., `[ { name: 'apple', color: 'red' }, { name: 'banana', color: 'yellow' } ]`).

## 4. `npm` (Node Package Manager)
* Standard package manager for Node.js, bundled automatically when installing Node.
* **Packages** are reusable libraries written by developers worldwide (hosted on npmjs.com).
* **Verify install (no need to memorize installer steps):** `node -v` and `npm -v`.

### Per-Project Workflow (`figlet` & `MyProject`)
1. Create and enter a project folder: `mkdir MyProject && cd MyProject`
2. Initialize `package.json`: `npm init` *(or `npm init -y` to accept defaults)*
3. Install a package (copy exact command from npmjs.com): `npm install figlet`
4. Run your entry file from inside the folder: `node index.js`

### Sample `package.json` (`04-backend/MyProject/package.json`)
```json
{
  "name": "myproject",
  "version": "1.0.0",
  "description": "this is my first project ",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "Sagarika",
  "license": "ISC",
  "type": "commonjs"
}
```

## 5. Key npm Files & Folders

| File / Folder | Purpose | Commit to Git? |
| :--- | :--- | :--- |
| **`node_modules/`** | Stores every installed package and its nested sub-dependencies for this project | **No** (add to `.gitignore`) |
| **`package.json`** | Stores project metadata (`name`, `version`, `scripts`, `type`, `dependencies`) | **Yes** |
| **`package-lock.json`** | Records the exact resolved version of every installed dependency and sub-dependency | **Yes** |

* **Restoring deleted `node_modules/`:** Run **`npm install`** inside the project folder—npm reads `package.json` (and `package-lock.json` for exact versions) and reinstalls everything.

## 6. Local vs. Global Installation
* **Local install (best practice):** `npm install <package-name>` — installs inside the current project folder's `node_modules/` only (not available in other folders).
* **Global install:** `npm install -g <package-name>` — installs system-wide (mainly for CLI tools like `nodemon`).
* **`npm link <package-name>`:** Links a globally installed (or locally developed) package into the current project's `node_modules/`; it does **not** install the package from npm by itself.

## 7. `require` (CommonJS) vs. `import` (ES Modules)

| Feature | `require` (CommonJS) | `import` (ES Modules) |
| :--- | :--- | :--- |
| **Syntax** | `const { sum } = require("./math");` | `import { sum } from "./math.js";` |
| **Local file extension** | Optional (`.js` inferred) | Required (`./math.js`) |
| **Loading behavior** | Synchronous | Asynchronous |
| **Selective loading** | Loads the full module first (even when destructuring) | Statically analyzed; enables tree-shaking in bundlers |
| **`package.json` setting** | `"type": "commonjs"` *(default)* | `"type": "module"` |

* **Consistency rule:** Pick **one** style (`commonjs` or `module`) per project directory.
* **Switching `MyProject` to `import`:** **Replace** `"type": "commonjs"` with `"type": "module"` in `package.json` (never add a second `"type"` key, and keep trailing commas valid), then install/use packages such as `random-words` (`import { generate } from "random-words";` for v2+).