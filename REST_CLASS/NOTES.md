# Module 36 — REST APIs (Quora Posts CRUD App)

## 1. What is REST?
* **REST (Representational State Transfer)** is an architectural style that defines constraints for building web services.
* We build **RESTful APIs** to perform **CRUD** operations on resources using standard HTTP methods and resource URLs.
* **Naming rule:** Use **nouns** (typically plural, like `/posts`), **not verbs** (avoid `/getPosts`, `/addPost`, `/deletePost`). The HTTP method already describes the action.

## 2. HTTP Methods & CRUD Operations

| HTTP Method | CRUD Operation | Purpose |
| :--- | :--- | :--- |
| **`GET`** | **Read** | Retrieve resource(s) from the server |
| **`POST`** | **Create** | Submit new data to create a resource |
| **`PUT`** | **Update** | Replace an existing resource completely |
| **`PATCH`** | **Update** | Update specific field(s) of an existing resource |
| **`DELETE`** | **Delete** | Remove an existing resource |

## 3. RESTful Routes in Our App (Port `3002`)

| Route | HTTP Method | Name | Action | View / Result |
| :--- | :--- | :--- | :--- | :--- |
| `/posts` | `GET` | **INDEX** | Get data for all posts | Renders `views/index.ejs` with `{ posts }` |
| `/posts/new` | `GET` | **NEW** | Show form to create a post | Renders `views/new.ejs` |
| `/posts` | `POST` | **CREATE** | Generate UUID, push new post to `posts` | `res.redirect("/posts")` |
| `/posts/:id` | `GET` | **SHOW / VIEW** | Find 1 post matching `req.params.id` | Renders `views/show.ejs` with `{ post }` |
| `/posts/:id/edit` | `GET` | **EDIT** | Find 1 post and show edit form | Renders `views/edit.ejs` with `{ post }` |
| `/posts/:id` | `PATCH` | **UPDATE** | Update `post.content` from `req.body.content` | `res.redirect("/posts")` |
| `/posts/:id` | `DELETE` | **DESTROY** | Remove matching post with `posts.filter(...)` | `res.redirect("/posts")` |

* **Route-order rule:** Keep `GET /posts/new` **above** `GET /posts/:id`. Otherwise Express treats `"new"` as an `:id` parameter and searches `posts` for `id === "new"`.

## 4. `res.redirect("/posts")` — Why It Matters
* **Two separate routes work together:**
  1. `GET /posts/new` only serves the HTML form (`new.ejs`).
  2. Submitting that form sends a **`POST /posts`** request carrying `username` and `content` in `req.body` — a different endpoint/method from `GET /posts/new` and from `GET /posts`.
* **What happens *without* `res.redirect()`:**
  * If `POST /posts` only called `res.send(...)`, the user stays stuck on a plain response page and has to manually go back and refresh `/posts` to see the new post.
  * If `POST /posts` called `res.render("index.ejs", { posts })` directly, the browser address bar stays on a `POST` response — refreshing the page re-submits the form and **creates duplicate posts**.
* **What `res.redirect("/posts")` does (Post → Redirect → Get pattern):**
  * After pushing/updating/deleting data, the server tells the browser to send a fresh **`GET /posts`** request.
  * The URL returns cleanly to `/posts`, the updated list renders, and refreshing the page only re-runs `GET /posts` safely.

## 5. `uuid` Package (Unique Post IDs)
* **Why we needed it:** Early posts only had `username` and `content`, so `/posts/:id` and individual *See this post* links weren't possible. `uuid` generates unique random string IDs (RFC 4122/9562 style, e.g., `1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed`) for every starter and newly created post.
* **Install:** `npm install uuid` *(official docs: npmjs.com/package/uuid)*
* **Usage in `index.js`:**
  ```js
  const { v4: uuidv4 } = require("uuid");
  let id = uuidv4();
  ```
* **Important notes:**
  * `v4` generates a random UUID. (Node.js also provides built-in `crypto.randomUUID()` with no extra install, and newer `uuid` major releases may have updated ESM/CommonJS import rules depending on the version installed.)
  * Because `posts` is stored **in memory**, restarting the server (`nodemon` save/restart) regenerates brand-new UUIDs — any older `/posts/<old-id>` tab open in the browser becomes invalid until you refresh `/posts`.

## 6. `method-override` Package (PATCH & DELETE from HTML Forms)
* **The HTML limitation:** Standard HTML `<form>` elements natively support only **`GET`** and **`POST`** methods — writing `method="PATCH"` or `method="DELETE"` in HTML falls back to `GET`.
* **Install:** `npm install method-override`
* **Setup in `index.js` (register before routes):**
  ```js
  const methodOverride = require("method-override");
  app.use(methodOverride("_method"));
  ```
* **How it works:** The form sends a `POST` request with a query string (`?_method=PATCH` or `?_method=DELETE`). Middleware intercepts it and overrides `req.method` to `PATCH` or `DELETE` so the matching Express route runs.
  * **Edit (`views/edit.ejs`):** `<form method="POST" action="/posts/<%= post.id %>?_method=PATCH">`
  * **Delete (`views/index.ejs`):** `<form method="post" action="/posts/<%= post.id %>?_method=DELETE">`

## 7. Quick Architecture Summary (`rest_class/`)

```text
rest_class/
├── index.js          # Express server, middleware, in-memory posts array & 7 REST routes
├── public/
│   └── style.css     # Basic styling (maroon h1, blanchedalmond .post cards, italic .user)
└── views/
    ├── index.ejs     # Lists all posts + See post (<a>), Edit (<a>), Delete (<form>), New (<a>)
    ├── new.ejs       # Form posting username & content to POST /posts
    ├── show.ejs      # Single post detail view (id, @username, content)
    └── edit.ejs      # Edit form sending content via POST + ?_method=PATCH
```

* **`<a>` links vs. `<form>` buttons:** Anchor tags (`<a>`) only send `GET` requests — so *See this post*, *Edit*, and *Create new post* use `<a>`, while *Delete* uses a `<form>` + `<button>`.
* **`let posts`, not `const`:** `DELETE /posts/:id` reassigns the array (`posts = posts.filter((p) => id !== p.id)`), which would fail if `posts` were `const`.
* **CSS path fix:** Use **`href="/style.css"`** (with leading `/`), not `href="style.css"`. Nested routes like `/posts/:id` break relative CSS paths without the leading slash (your final `index.ejs` and `show.ejs` already use `/style.css`).
* **Middleware order:** Register `express.urlencoded({ extended: true })`, `express.static(...)`, and `methodOverride("_method")` **before** route handlers.

## 8. Gotchas to Remember (Code Left As-Is)
* **Missing-post crash:** `GET /posts/:id`, `GET /posts/:id/edit`, and `PATCH /posts/:id` assume `posts.find(...)` finds a match. Opening a stale ID after a server restart leaves `post` as `undefined` and throws a `TypeError` — in real apps, guard with `if (!post) return res.status(404).send("Post not found");`.
* **Minor template quirks (cosmetic only):** `index.ejs` currently displays `@<%= post.content %>` (extra `@` before content) and uses `class="psw"`; `new.ejs` and `edit.ejs` don't link `/style.css` yet. Neither breaks functionality.