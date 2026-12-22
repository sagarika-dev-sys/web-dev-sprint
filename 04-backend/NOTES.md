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

# Module 33 — Backend 2: Express.js

## 1. Setup & Installation
Install Express inside its own folder inside `04-backend/`:

```bash
mkdir expressDir && cd expressDir
npm init -y
npm install express
touch index.js
```

*(Root `.gitignore` already ignores `node_modules/`, so Express dependencies won't get pushed to GitHub.)*

## 2. Ports, Listening & Testing with Hoppscotch
* **Port:** A logical endpoint of a network connection used to exchange information between a web server and web clients (commonly `3000` or `8080` for local development).
* **Starting & stopping:** `app.listen(port, callback)` starts listening for incoming requests on `http://localhost:<port>`. Stop the server in Git Bash with **`Ctrl + C`**.
* **Hoppscotch requirement:** To hit `http://localhost:3000` from the **Hoppscotch** web app, install the **Hoppscotch browser extension** (or use the Hoppscotch Desktop app), because browsers restrict public HTTPS sites from sending requests directly to local HTTP servers.
* **Why `app.use` without `res.send()` hangs:** When you log `"request received"` without calling `res.send()`, Git Bash updates immediately, while the browser/Hoppscotch keeps loading because the server never sent a response back.

## 3. Sending Responses (`res.send`)
`res.send()` sends a response back and ends the request–response cycle:
* **Plain text:** `res.send("this is a basic response");`
* **HTML string:** `res.send("<h1>Fruits</h1><ul><li>apple</li><li>banana</li></ul>");`
* **JS object / array:** Express automatically converts it to JSON (`Content-Type: application/json`).
* **One-response rule:** Calling `res.send()` twice for the same request throws **`ERR_HTTP_HEADERS_SENT`**.

## 4. Routing (`app.get`, `app.post`)
* **Routing** is the process of selecting a path for traffic inside a network, or between/across multiple networks. In Express, it maps an **HTTP method + URL path** to a specific handler function.
* **`GET`** — used to request/fetch data (what a browser address bar sends when you visit a URL).
* **`POST`** — used to send/submit data to the server (test with **Hoppscotch**, Postman, `curl`, or an HTML form—browsers don't send `POST` from the URL bar).
* **No duplicate routes:** If you define `app.get("/", ...)` twice, Express runs only the **first** one and never reaches the second.

### Why `app.get("*", ...)` Failed (Express 4 vs. Express 5)
* **Express 4:** `app.get("*", ...)` worked as a catch-all wildcard for GET requests.
* **Express 5** *(installed by default via `npm install express`)*: Upgraded `path-to-regexp` to v8, which rejects bare `*` wildcards and crashes with a `PathError` (`Missing parameter name at index 1: *`).

| Approach | Express 4 | Express 5 | HTTP Methods Covered |
| :--- | :--- | :--- | :--- |
| `app.get("*", handler)` | Works | **Crashes (`PathError`)** | GET only |
| `app.get("/{*splat}", handler)` | Not needed | Works *(incl. `/`)* | GET only |
| **`app.use((req, res) => ...)`** | **Works** | **Works** | **All methods (`GET`, `POST`, etc.)** |

### Why Catch-All `app.use()` Must Be Written *Below* `app.get` / `app.post`
* **Top-to-bottom matching:** Express evaluates handlers strictly in the order they appear in your file. The first handler whose method and path match runs—and if it calls `res.send()` (without calling `next()`), Express **stops searching** the remaining routes.
* **No path = matches everything:** Calling `app.use((req, res) => ...)` with no path argument acts as a universal wildcard matching **every URL and every HTTP method** (`GET`, `POST`, `PUT`, `DELETE`, etc.).
* **What goes wrong if placed too high:** If `app.use(...)` sits *above* `app.post("/")`, a `POST /` request hits `app.use(...)` first, receives `"this path doesn't exist"`, and **`app.post("/")` is never reached**.
* **Correct order in `index.js`:**
  1. Specific routes (`app.get("/")`, `app.get("/apple")`, `app.post("/")`, `app.get("/search")`)
  2. Dynamic routes (`app.get("/:username/:id")`)
  3. Catch-all 404 handler (`app.use((req, res) => res.status(404).send("..."))`)
  4. `app.listen(port, ...)` at the bottom
* **Status code reminder:** Always use **`404`** (*Not Found*) for nonexistent paths—not `200` (*OK*).

## 5. Nodemon (Auto-Restart Tool)
* **Nodemon** automatically restarts the Node server whenever you save code changes, removing the need to manually press `Ctrl + C` and re-run `node index.js`.
* **Global install (recommended):** `npm install -g nodemon`
* **Run server:** `nodemon index.js`
* **Manual restart while running:** type **`rs`** and press Enter.
* **Sample Bash output:**
  ```text
  [nodemon] 3.1.14
  [nodemon] to restart at any time, enter `rs`
  [nodemon] watching path(s): *.*
  [nodemon] watching extensions: js,mjs,cjs,json
  [nodemon] starting `node index.js`
  Example app listening on port 3000
  [nodemon] restarting due to changes...
  [nodemon] starting `node index.js`
  Example app listening on port 3000
  ```
* *(Modern Node.js also offers built-in `node --watch index.js`, though the course uses `nodemon`.)*

## 6. Path Parameters (`req.params`)
* Variables embedded directly in the URL path using a colon (`:`):
  ```js
  app.get("/:username/:id", (req, res) => {
    let { username, id } = req.params;
    res.send(`welcome to username : ${username} : id:${id}`);
  });
  ```
* Visiting `http://localhost:3000/sagarika/101` sets `req.params` to `{ username: "sagarika", id: "101" }`.
* **Ordering tip:** Place fixed routes (like `/search`) before single-segment dynamic routes (like `/:username`) so static URLs aren't accidentally treated as parameter values.

## 7. Query Strings (`req.query`)
* Extra `key=value` pairs appended after `?` and separated by `&`:
  * Example URL (Hoppscotch): `http://localhost:3000/search?q=apple&color=green`
  * Parsed `req.query`: `{ q: "apple", color: "green" }`
* **Use `return` on early responses:**
  ```js
  app.get("/search", (req, res) => {
    let { q } = req.query;
    if (!q) {
      return res.send("<h1>nothing searched</h1>");
    }
    res.send(`<h1>search results : ${q}</h1>`);
  });
  ```
  Without `return`, requesting `/search` with no `q` executes both `res.send()` calls and crashes with `ERR_HTTP_HEADERS_SENT`.


  # Module 34 — Backend 3: EJS (Embedded JavaScript Templates)

## 1. What is EJS & Setup
* **EJS** is a templating language that lets you generate dynamic **HTML markup using plain JavaScript**.
* **Setup inside `04-backend/EJSDIR/`:**
  ```bash
  mkdir EJSDIR && cd EJSDIR
  npm init -y
  npm install express ejs
  mkdir views public
  ```
* **Why we don't write `require("ejs")`:** Even though you *must* install `ejs` via npm, calling `app.set("view engine", "ejs")` tells Express to load `ejs` internally when rendering templates.
* **`res.send()` vs. `res.render()`:**
  * `res.send()` — sends plain text, small inline HTML strings, or JSON directly.
  * `res.render("home.ejs", data)` — compiles an `.ejs` template file (located inside `views/`), injects optional JS data, and sends the final HTML to the client. *(With `view engine` set to `ejs`, `res.render("home")` also works.)*

## 2. The `views` Directory Lookup Issue & `__dirname` Fix
* **Situation:** Running `nodemon index.js` from *inside* `EJSDIR/` worked fine. After moving one folder up (`cd ..` into `web-dev-sprint/`) and running `nodemon EJSDIR/index.js`, Express failed to find `home.ejs`.
* **Root cause:** By default, Express looks for a `views/` folder relative to the **Current Working Directory (`process.cwd()`)** where the terminal command was launched (`web-dev-sprint/views`), **not** relative to the folder where `index.js` actually lives (`web-dev-sprint/EJSDIR/views`).
* **The fix:**
  ```js
  const path = require("path");
  app.set("views", path.join(__dirname, "views"));
  ```
* **How it prevents the error:**
  * `__dirname` is a built-in Node.js (CommonJS) variable containing the **absolute path to the folder holding the current JS file (`index.js`)**.
  * `path.join(__dirname, "views")` safely builds the exact path (`.../web-dev-sprint/EJSDIR/views`) using OS-appropriate separators.
  * Now `res.render("home.ejs")` finds the template reliably whether you start the server from inside `EJSDIR/`, from `web-dev-sprint/`, or from anywhere else.
  * *(Apply the same `path.join(__dirname, "public")` pattern to `express.static(...)` for the exact same reason.)*

## 3. Interpolation Syntax & EJS Tags
**Interpolation** means embedding expressions inside marked-up text—just like JS template literals (`` `this is my name ${name}.` ``). EJS provides tags to embed JS directly inside `.ejs` templates:

| Tag | Name | Purpose | Prints Output? |
| :--- | :--- | :--- | :--- |
| **`<%= value %>`** | Escaped output | Evaluates JS and inserts result as safe **plain text** (escapes `<`, `>`, `&` to help prevent XSS) | Yes (escaped) |
| **`<%- value %>`** | Unescaped output | Evaluates JS and inserts **raw HTML** directly (used for `include()` partials & trusted HTML) | Yes (raw HTML) |
| **`<% code %>`** | Scriptlet tag | Runs JS **control flow** (`if`, `else`, `for`) with no printed output | No |
| **`<%# comment %>`** | Comment tag | Template comment ignored during rendering and absent from sent HTML | No |

## 4. Passing Data to EJS
Pass an object as the second argument to `res.render(template, dataObject)`. Every key becomes a variable inside that `.ejs` file:

* **`index.js`:**
  ```js
  app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6) + 1;
    res.render("rolldice.ejs", { num: diceVal });
  });
  ```
  *(Always multiply by `6` for a standard 1–6 die; `* 5` + `1` only yields 1–5.)*
* **`views/rolldice.ejs`:** `<h1>Dice gave value : <%= num %></h1>`

## 5. Conditionals & Loops in EJS
Every opening JS brace (`{`) inside `<% ... %>` needs a matching closing `<% } %>`:

* **Conditional (`if`):**
  ```ejs
  <% if (num == 6) { %>
      <h2>Nice! Roll dice again.</h2>
  <% } %>
  ```
* **Loop (`for...of`):**
  ```ejs
  <ul>
      <% for (let name of followers) { %>
          <li><%= name %></li>
      <% } %>
  </ul>
  ```
* **Instagram dynamic route tip:** If you pass `instaData[username]` from `data.json`, always check `if (data)` before calling `res.render(...)` and return `res.status(404)` for missing usernames so EJS doesn't crash on `undefined`. Also prefer `/ig/:username` when adding more routes so automatic browser requests like `/favicon.ico` don't hit `/:username`.

## 6. Serving Static Files (`express.static`)
* Static assets (CSS, frontend JS, images) live in a `public/` folder served via middleware:
  ```js
  app.use(express.static(path.join(__dirname, "public")));
  ```
* **Crucial URL rule:** Express treats `public/` itself as the web root for static assets. Link CSS in EJS as:
  * Correct: `<link rel="stylesheet" href="/style.css">`
  * Wrong: `<link rel="stylesheet" href="public/style.css">` *(causes 404)*
  * Risky: `<link rel="stylesheet" href="style.css">` *(no leading `/` breaks on nested routes like `/ig/cats`)*

## 7. Includes / Partials (`<%- include(...) %>`)
* **Partials** let you reuse repeated sections (`head`, `navbar`, `footer`) across multiple `.ejs` pages instead of copy-pasting markup.
* Place partials in `views/includes/` (e.g., `views/includes/head.ejs`).
* Include them using **`<%-`** (unescaped HTML), **not** `<%=`:
  ```ejs
  <%- include("includes/head.ejs") %>
  ```
* **`<%=` vs. `<%-`:**
  * `<%= include("includes/head.ejs") %>` **HTML-escapes** the output—the browser prints raw `<head>...</head>` text on the screen instead of applying the tags.
  * `<%- include("includes/head.ejs") %>` **renders the HTML unescaped**, so the browser parses the `<head>` and loads `/style.css` properly.
* **Path resolution:** `include()` resolves paths relative to the **current `.ejs` file**, not `index.js` or `process.cwd()`.

# Module 35 — Miscellaneous: GET/POST & JavaScript OOP

## 1. GET vs. POST Requests

| Feature | GET Request | POST Request |
| :--- | :--- | :--- |
| **Purpose** | Retrieve/read data from the server | Create, write, or update data on the server |
| **Where data goes** | **Query string** in the URL (`?user=adam&password=123`) | **Request body** (not shown in URL) |
| **Data types & size** | String data only; length limited by browsers/servers | Can send text, JSON, form data, files, etc.; much larger payloads |
| **URL visibility / safety** | Visible in URL, browser history, and server logs (unsafe for passwords) | Hidden from URL and history — **safer than GET**, though **HTTPS** is still required to encrypt the body in transit |
| **Bookmarkable / Cached** | Typically yes | Typically no |

### Form `action`: Relative vs. Full URL
* **`action="/register"` (relative):** Works when the HTML page is served by the **same** Express server (`localhost:3000`).
* **`action="http://localhost:3000/register"` (full URL):** Required when opening `Frontend/index.html` separately (directly in the browser or via Live Server) so the browser knows to submit to the Express backend on port `3000`.
* **Matching attribute names:** Every `<input name="...">` attribute must match the key destructured in Express (e.g., `name="password"` ↔ `let { user, password } = req.query`).

## 2. Handling GET & POST in Express
* **Setup:** Initialize npm and install Express inside `04-backend/Miscellaneous/Backend/` (`npm init -y && npm install express`).
* **Handling `GET`:** Data arrives in `req.query` automatically (no extra parser needed):
  ```js
  app.get("/register", (req, res) => {
    let { user, password } = req.query;
    res.send(`standard GET response. welcome ${user}!`);
  });
  ```
* **Handling `POST`:** Data arrives in `req.body`, which Express does **not** parse by default. Register both body-parsing middlewares **above** your routes:
  ```js
  app.use(express.urlencoded({ extended: true })); // Parses HTML form submissions (x-www-form-urlencoded)
  app.use(express.json());                         // Parses JSON bodies (application/json)

  app.post("/register", (req, res) => {
    let { user, password } = req.body || {};
    res.send(`standard POST response. welcome ${user}!`);
  });
  ```
* **Why Hoppscotch returned `undefined`:** `express.urlencoded()` only parses URL-encoded form data—it **cannot parse JSON**. Adding `express.json()` fixes raw JSON `POST` bodies. Always match Hoppscotch's `Content-Type` header (`application/json` vs. `application/x-www-form-urlencoded`) to the body you send, and restart the server after adding middleware.

## 3. Object-Oriented Programming (OOP) — Prototypes & Prototype Chain
* **Object Prototypes:** The mechanism by which JavaScript objects inherit features from one another—like a single shared template object containing methods and properties so individual instances don't each need their own copy.
* **Prototype Chain:** Every object in JavaScript has a built-in property called its **prototype**. Because a prototype is itself an object, it has its own prototype, forming a **prototype chain**. The chain ends when it reaches an object whose prototype is **`null`** (above `Object.prototype`).
* **Inspecting prototypes in the browser console:**
  * `arr.__proto__` — reference to the prototype object that `arr` inherits from (`Array.prototype`). *(Modern standard equivalent: `Object.getPrototypeOf(arr)`.)*
  * `Array.prototype` — actual template object holding array methods (`push`, `pop`, `map`, etc.).
  * `String.prototype` — actual template object holding string methods (`toUpperCase`, `trim`, etc.).
* **Modifying a prototype (demo only — avoid in real apps):**
  ```js
  arr.__proto__.push = (n) => {
    console.log("pushing no. =", n);
  };
  ```
  Mutating built-in prototypes overrides that method for every array using that prototype.

## 4. Three Ways to Create Objects in JS

### A. Factory Function (Avoid for Many Instances)
A regular function that builds and returns a new object:
```js
function PersonMaker(name, age) {
  const person = {
    name: name,
    age: age,
    talk() {
      console.log(`Hi, my name is ${this.name}`);
    },
  };
  return person;
}

let p1 = PersonMaker("adam", 25); // creates copy #1 of talk()
let p2 = PersonMaker("eve", 25);  // creates copy #2 of talk()
p1.talk === p2.talk;              // false
```
* **Why `p1.talk === p2.talk` is `false`:** Every time `PersonMaker()` executes, it allocates a **brand-new object** *and* a **brand-new `talk` function copy** at a separate location in memory. In JS, `===` compares functions by **memory reference**, not by identical code—so two separate copies return `false` and waste memory as object counts grow.

### B. Constructor Function + `new` Operator (Better)
```js
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.talk = function () {
  console.log(`Hi, my name is ${this.name}`);
};

let p1 = new Person("adam", 25);
let p2 = new Person("eve", 25);
p1.talk === p2.talk; // true
```
* **What `new` does behind the scenes:**
  1. Creates a blank plain JS object (`{}`).
  2. Links that object's prototype to `Person.prototype`.
  3. Binds `this` inside `Person` to the new object and runs the function body.
  4. Returns the initialized instance automatically.
* **Why `p1.talk === p2.talk` is `true`:** Both `p1` and `p2` share the **single** `talk` function stored on `Person.prototype` instead of keeping duplicate copies. *(If you instead put `this.talk = function () {}` inside the constructor body, it creates duplicates just like a factory function.)*

### C. ES6 `class` Syntax (Best / Modern Approach)
```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  talk() {
    console.log(`Hi, my name is ${this.name}`);
  }
}

let p1 = new Person("adam", 25);
let p2 = new Person("eve", 25);
p1.talk === p2.talk; // true
```
* **How it works under the hood:** Classes are **syntactic sugar** over constructor functions and prototypes. Even though `talk()` is written cleanly inside the `class` block, JavaScript still attaches it to `Person.prototype`, so all instances share one copy in memory.

## 5. Inheritance (`extends` & `super`) & Method Overriding
**Inheritance** allows a child (derived) class to reuse properties and methods from a parent (base) class while adding or customizing its own features.

### Example 1: `Person` → `Student` & `Teacher` (using `super`)
```js
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  talk() {
    console.log(`Hi, my name is ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, age, marks) {
    super(name, age); // calls Person's constructor (must run before using "this")
    this.marks = marks;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
}
```

### Example 2: Method Overriding (`Mammal` → `Dog` & `Cat`)
When a child class defines a method with the **same name** as a parent method, the child's version overrides the parent's version for instances of that child class:
```js
class Mammal {
  constructor(name) {
    this.name = name;
    this.type = "warm-blooded";
  }
  eat() {
    console.log("I am eating");
  }
}

class Dog extends Mammal {
  constructor(name) {
    super(name);
  }
  bark() {
    console.log("wooff..");
  }
  eat() {
    console.log("dog is eating"); // overrides Mammal.eat()
  }
}

class Cat extends Mammal {
  constructor(name) {
    super(name);
  }
  meow() {
    console.log("meow..");
  }
  eat() {
    console.log("cat is eating"); // overrides Mammal.eat()
  }
}
```
*(Tip: Call `super.eat()` inside a child's `eat()` method whenever you want to extend the parent behavior instead of completely replacing it.)*

## 6. OOP Summary Sheet (Quick Revision Q&A)
* **Qs1. What is OOP?** A programming paradigm built around classes and objects that structures code into simple, reusable blueprints (classes) used to create individual object instances.
* **Qs2. Benefits of OOP in JS:** Improved code organization, reusability, better maintainability, and closer modeling of real-world entities.
* **Qs3. Object vs. Class:** An **object** is a standalone entity with properties, methods, and a type (created directly, via factories, or via constructors/classes). A **class** is the blueprint used to create objects.
* **Qs4. Constructor function:** A special function used with `new` to create and initialize objects with instance properties (shared methods belong on `Constructor.prototype`).
* **Qs5. Prototype chain:** Every object has a built-in prototype, which is itself an object with its own prototype—chaining upward until a prototype of **`null`** is reached.
* **Qs6. Constructor vs. Class:** A constructor function directly creates and initializes objects; a class defines the cleaner framework/blueprint (classes are syntactic sugar over constructor functions and prototypes).
* **Qs7. Why is `new` used?** To create a fresh instance of an object, link its prototype to the constructor's `prototype`, bind `this` to that new object, and return it.
* **Qs8. Inheritance:** The ability of a class (`extends`) to derive properties and methods from a parent class while defining its own.
* **Qs9. `super` keyword:** References the parent class inside a child class—used to invoke the parent's constructor (`super(...)`) or access parent methods (`super.method()`).