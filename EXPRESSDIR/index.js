/* ============================================================================
   0. EXPRESS SERVER SETUP
   What it's about: Imports Express, creates the app instance, and defines
   port 3000 (the logical endpoint where this server listens for requests).
   Run with "nodemon index.js" so the server auto-restarts on file edits.
   ============================================================================ */
const express = require("express");
const app = express();
const port = 3000;

/* ============================================================================
   1. LISTENING ONLY (app.use WITHOUT res.send — Reference Only)
   What it's about: Logs "request received" in Git Bash whenever a request hits
   localhost:3000, but never sends a response back—so the browser or Hoppscotch
   stays stuck loading until it times out. Uncomment alone to test.
   ============================================================================ */
// app.use((req, res) => {
//   console.log("request received");
// });

/* ============================================================================
   2. SENDING BASIC TEXT & HTML RESPONSES (Reference Only)
   What it's about: Demonstrates res.send() with plain text or an HTML string.
   Keep commented out while running Sections 3-5, because an app.use() handler
   above routes without next() intercepts every request before routes run.
   ============================================================================ */
// app.use((req, res) => {
//   console.log("request received");
//   res.send("this is a basic response");
// });
//
// app.use((req, res) => {
//   console.log("request received");
//   let code = "<h1>Fruits</h1><ul><li>apple</li><li>banana</li></ul>";
//   res.send(code);
// });

/* ============================================================================
   3. ROUTING (GET & POST HANDLERS)
   What it's about: Maps specific paths and HTTP methods to responses. Browser
   address bars send GET requests; test POST / using Hoppscotch (with the
   Hoppscotch browser extension or Desktop app for localhost access).
   ============================================================================ */
app.get("/", (req, res) => {
  res.send("you contacted root path");
});

app.get("/apple", (req, res) => {
  res.send("you contacted apple path");
});

app.get("/orange", (req, res) => {
  res.send("you contacted orange path");
});

app.post("/", (req, res) => {
  res.status(200).send("you sent a post request");
});

/* ============================================================================
   4. QUERY STRINGS (req.query)
   What it's about: Reads key-value pairs after "?" in URLs such as
   http://localhost:3000/search?q=apple&color=green. The "return" prevents
   calling res.send() twice (which triggers ERR_HTTP_HEADERS_SENT).
   ============================================================================ */
app.get("/search", (req, res) => {
  let { q } = req.query;
  if (!q) {
    return res.send("<h1>nothing searched</h1>");
  }
  res.send(`<h1>search results : ${q}</h1>`);
});

/* ============================================================================
   5. PATH PARAMETERS (req.params)
   What it's about: Captures dynamic URL segments prefixed with ":" (for example
   /sagarika/101 maps username = "sagarika" and id = "101"). Place static
   routes before dynamic ones at the same segment level to avoid shadowing.
   ============================================================================ */
app.get("/:username/:id", (req, res) => {
  let { username, id } = req.params;
  res.send(`welcome to username : ${username} : id:${id}`);
});

/* ============================================================================
   6. CATCH-ALL 404 HANDLER (MUST STAY BELOW ALL ROUTES)
   What it's about: Runs only when no GET or POST route above matched. Because
   app.use() without a path matches every URL and HTTP method, placing it
   above app.post() or app.get() blocks those routes permanently. Works in both
   Express 4 and Express 5 without using the broken bare "*" wildcard.
   ============================================================================ */
app.use((req, res) => {
  res.status(404).send("this path doesn't exist");
});

/* ============================================================================
   7. START SERVER (KEEP AT THE BOTTOM)
   What it's about: Binds the app to port 3000 after all routes and middleware
   are registered. Stop the running server in Git Bash with Ctrl + C.
   ============================================================================ */
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});