const express = require("express");
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended:true })); // till after this hopcotch will give undefined uer as urlencoded is not able to encode json format 
app.use(express.json()); // now it can encode json format too

app.get("/register",(req,res)=>{
    let { user , password } = req.query;
    res.send(`standard GET response. welcome ${user}`);
});
app.post("/register",(req,res)=>{
    let { user , password } = req.body;
    res.send(`standard POST response.welcome ${user}`);
});



app.listen(port,()=>{
    console.log(`listening to port ${port}`);
});



/* ============================================================================
   0. EXPRESS SERVER & BODY-PARSING MIDDLEWARE
   What it's about: Sets up Express on port 3000 and registers both body
   parsers before any routes run. express.urlencoded parses HTML form data
   (application/x-www-form-urlencoded) and express.json parses JSON payloads
   (application/json) sent from tools like Hoppscotch, fetch, or Axios.
   ============================================================================ */
// const express = require("express");
// const app = express();
// const port = 3000;

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// /* ============================================================================
//    1. HANDLING GET /register (req.query)
//    What it's about: Reads form inputs appended to the URL query string after
//    "?" (for example /register?user=adam&password=123) and replies with a
//    personalized greeting.
//    ============================================================================ */
// app.get("/register", (req, res) => {
//   let { user, password } = req.query;
//   res.send(`standard GET response. welcome ${user}!`);
// });

// /* ============================================================================
//    2. HANDLING POST /register (req.body)
//    What it's about: Reads form or JSON data from the HTTP request body. The
//    "|| {}" fallback prevents a TypeError crash if a request arrives with no
//    body or an unsupported Content-Type header (common in Express 5).
//    ============================================================================ */
// app.post("/register", (req, res) => {
//   let { user, password } = req.body || {};
//   res.send(`standard POST response. welcome ${user}!`);
// });

// /* ============================================================================
//    3. START SERVER
//    What it's about: Listens for incoming GET and POST requests on port 3000.
//    Run inside Backend/ with "nodemon index.js" and stop with Ctrl + C.
//    ============================================================================ */
// app.listen(port, () => {
//   console.log(`listening to port ${port}`);
// });