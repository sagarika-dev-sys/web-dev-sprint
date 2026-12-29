# Module 51 Notes — Express Router & Cookies

## 1. Express Router
- **Purpose:** Organizes Express routes into modular files so `app.js` does not become bloated.
- **Create a router:**
  ```js
  const express = require("express");
  const router = express.Router();
  module.exports = router;
  ```
- **Mount in `app.js`:**
  ```js
  const listings = require("./routes/listing.js");
  const reviews = require("./routes/review.js");

  app.use("/listings", listings);
  app.use("/listings/:id/reviews", reviews);
  ```
- **Path rule (common trap):** Paths inside the router are **relative** to the mount path in `app.js`.
  - Mounted at `"/listings"` -> use `"/"`, `"/new"`, `"/:id"` (NOT `"/listings"`).
- **Parent params (`mergeParams`):** When a parameter like `:id` is in `app.js`, Express does not pass it into the child router unless you enable `mergeParams`:
  ```js
  const router = express.Router({ mergeParams: true });
  ```
  *(Used in `WANDERLUST-MAJORPROJECT/routes/review.js` so `req.params.id` is available inside `POST /` and `DELETE /:reviewId`.)*

## 2. Web Cookies (HTTP Cookies)
- **What they are:** Small blocks of data created by a web server while a user browses a site and stored on the user's device by the browser.
- **Why they're used:** HTTP is stateless, so cookies help servers remember preferences, tracking info, or session IDs across requests.
- **Setup:** Install the parser middleware first:
  ```powershell
  npm install express cookie-parser
  ```
- **Unsigned cookie (send & read):**
  ```js
  const cookieParser = require("cookie-parser");
  app.use(cookieParser()); // or pass a secret for signed cookies too

  app.get("/getcookies", (req, res) => {
    res.cookie("greet", "namaste");
    res.send("sent you some cookies!");
  });

  // Read unsigned cookies on later requests via req.cookies
  ```

## 3. Signed Cookies (Tamper Detection)
- **Key idea:** Signing adds a cryptographic signature to the cookie value using a secret string so the server can detect if the user modified it in the browser.
  - Note: signing checks **integrity** (tampering), *not* secrecy/encryption—the value itself is still visible in browser DevTools.
- **Slide sample (response directly in browser):**
  ```js
  const express = require("express");
  const app = express();
  const cookieParser = require("cookie-parser");

  app.use(cookieParser("secretcode"));

  app.get("/getsignedcookie", (req, res) => {
    res.cookie("color", "red", { signed: true });
    res.send("done!");
  });

  app.get("/verify", (req, res) => {
    res.send(req.signedCookies);
  });

  app.listen(3000, () => {
    console.log("server listening to port 3000");
  });
  ```
- **Classroom `server.js` variation:** Uses `res.cookie("made-in", "India", { signed: true })` and logs `console.log(req.signedCookies)` in `/verify` while sending `"verified"`.

### Unsigned vs. Signed Cookies
| Feature | Unsigned Cookie | Signed Cookie |
| :--- | :--- | :--- |
| Middleware setup | `app.use(cookieParser())` | `app.use(cookieParser("secretcode"))` |
| Sending | `res.cookie("greet", "namaste")` | `res.cookie("color", "red", { signed: true })` |
| Reading object | `req.cookies` | `req.signedCookies` |
| If value is edited in DevTools | Server accepts the new value | Typically logs `{ color: false }` (or `{}` if the signature format breaks) |

### Quick Test Order (`localhost:3000`)
1. Visit `/getsignedcookie` -> sets the signed cookie in browser DevTools (`Application` -> `Cookies`).
2. Visit `/verify` -> shows `{ color: "red" }` (or `{ 'made-in': 'India' }` in terminal).
3. Edit the cookie value in DevTools and reload `/verify` -> shows `false` (tamper detected) or `{}`.
4. **Production habit:** Store the secret string in an environment variable (`.env`) instead of hardcoding `"secretcode"`.

## 4. Mistakes I Hit & Fixes (Module 51)
- **Double route path (`GET /listings/listings`):** Used `router.get("/listings", ...)` inside `routes/listing.js` while mounted at `app.use("/listings/", listings)` -> changed to `router.get("/", ...)` and removed trailing slash in `app.js`.
- **`ReferenceError: app is not defined` in `routes/review.js`:** Copy-pasted `app.post` / `app.delete` instead of changing them to `router.post` / `router.delete`.
- **`ReferenceError: Listing is not defined` in `routes/review.js`:** Needed `const Listing = require("../models/listing.js");` in the new router file too.
- **`req.params.id` was `undefined` in review routes:** Fixed by switching `express.Router()` to `express.Router({ mergeParams: true })`.
- **Missing packages in `classroom`:** Installed `express` and `cookie-parser` inside `classroom/` before running `server.js`.
- **Forgetting `res.send(...)` after `res.cookie(...)`:** Leaves the browser request hanging; pair cookie-setting routes with `res.send(...)`.
- **Unsigned cookie missing in `req.signedCookies`:** Unsigned cookies (`greet`) only appear in `req.cookies`, not `req.signedCookies`.


---

# Module 52 Notes — State, Express Sessions & `connect-flash`

## 1. Stateful vs. Stateless Protocols
| Protocol Type | How It Works | Example |
| :--- | :--- | :--- |
| **Stateful** | Server saves status and session information between requests | FTP |
| **Stateless** | Server does not retain prior request/client state on its own | HTTP |

- Because HTTP is stateless, apps use **cookies + sessions** to remember a user across multiple requests (login state, flash messages, cart data, etc.).

## 2. Express Sessions (`express-session`)
- **Purpose:** Adds stateful session handling on top of stateless HTTP.
- **Install:**
  ```powershell
  npm install express-session
  ```
- **Basic middleware setup:**
  ```js
  const session = require("express-session");

  app.use(
    session({
      secret: "mysupersecretcode",
      resave: false,
      saveUninitialized: true,
    })
  );
  ```
  - **`secret`:** Signs the session ID cookie to detect tampering (use an environment variable in deployed apps instead of hardcoding).
  - **`resave: false`:** Avoids saving unmodified sessions back to the session store on every request.
  - **`saveUninitialized: true`:** Saves newly created, uninitialized sessions to the store (often switched to `false` later for stricter cookie/login flows).

## 3. Session Cookie Options
Slide configuration (3-day expiry):
```js
const sessionOptions = {
  secret: "mysecretcode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3), // wrap in new Date(...)
    maxAge: 1000 * 60 * 60 * 24 * 3,
    httpOnly: true,
  },
};
```
- **`expires` vs. `maxAge`:** The slide shows `Date.now() + ...` directly, which produces a number; `expires` expects a `Date` object (`new Date(...)`). `maxAge` takes milliseconds directly (Wanderlust uses `7 * 24 * 60 * 60 * 1000` for 7 days).
- **`httpOnly: true`:** Helps protect the session cookie from being read via client-side JavaScript (`document.cookie`), reducing XSS risk.

## 4. `connect-flash` (One-Time Messages)
- **What it is:** A special area inside the session used for storing temporary messages. Messages are written to flash and automatically cleared after being displayed once.
- **Install (requires `express-session`):**
  ```powershell
  npm install connect-flash
  ```
- **Required middleware order in `app.js`:**
  1. `app.use(session(sessionOptions));`
  2. `app.use(flash());`
  3. Middleware copying flash arrays onto `res.locals` (`res.locals.success`, `res.locals.error`)
  4. Route handlers / routers (including `/` if it ever uses session or flash)
- **Writing & reading flash messages:**
  - Set **before** redirecting: `req.flash("success", "New Listing Created!");` then `res.redirect("/listings");`.
  - Check **`.length`** in EJS: `req.flash(...)` returns `[]` when empty, and `[]` is truthy in JS — use `<% if (success && success.length) { %>` so an empty alert box doesn't render on every page.
- **Bootstrap `6.0.0-alpha.2` alert classes:** Use `alert theme-success` and `alert theme-danger` (instead of Bootstrap 5's `alert-success` / `alert-danger`).

## 5. Mistakes I Hit & Fixes (Module 52)
- **Duplicate `<%- body %>` in `boilerplate.ejs`:** Two `<div class="container">` blocks rendered every page twice -> keep one container with `flash.ejs` right above `<%- body %>`.
- **Unclosed `<%-` tag in `boilerplate.ejs`:** Stray `<%-` after `flash.ejs` threw `Could not find matching close tag for "<%-"`.
- **Broken/hardcoded `flash.ejs`:** Missing `<` before `div`, plus static placeholder text instead of checking `success && success.length` / `error && error.length`.
- **Missing `res.locals.error` in `app.js`:** Needed alongside `res.locals.success` whenever `flash.ejs` checks `error`.
- **`req.flash(...)` after `res.redirect(...)` in `DELETE /:id`:** Redirect ran before the delete message was written into the session -> put `req.flash(...)` first.
- **Missing `return` before `res.redirect("/listings")` in `GET /:id`:** Execution fell through to `res.render("listings/show.ejs", { listing })` with `listing` as `null`, causing a `TypeError` and a second-response crash (`ERR_HTTP_HEADERS_SENT`).