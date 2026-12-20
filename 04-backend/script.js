/* ============================================================================
   1. PROCESS & COMMAND-LINE ARGUMENTS (process.argv)
   What it's about: Reads arguments passed after "node script.js" in Git Bash.
   process.argv returns an array where index 0 is the Node executable path,
   index 1 is this script's path, and user-supplied arguments start at index 2.
   To print only user inputs, start the loop at i = 2 or use process.argv.slice(2).
   ============================================================================ */
console.log("hello!");

let arg = process.argv;
for (let i = 0; i < arg.length; i++) {
  console.log("hello to", arg[i]);
}

/* ============================================================================
   2. IMPORTING A LOCAL FILE (CommonJS: require + module.exports)
   What it's about: Loads the object exported by ./math.js using Node's
   built-in require() function and logs the whole object along with its
   sum(), mul(), and g properties. Works under "type": "commonjs".
   ============================================================================ */
const someVal = require("./math");
console.log(someVal);
console.log("sum:", someVal.sum(2, 4));
console.log("mul:", someVal.mul(3, 6));
console.log("value of g:", someVal.g);

/* ============================================================================
   3. REQUIRING A DIRECTORY (./fruits)
   What it's about: Passing a folder path to require() tells Node to load
   that folder's index.js file and return whatever it exports (here, an array
   of fruit objects).
   ============================================================================ */
const fruits = require("./fruits");
console.log(fruits);

/* ============================================================================
   4. ES MODULE IMPORT (Reference Only — Requires "type": "module")
   What it's about: Shows modern ES module import syntax, which loads named
   exports asynchronously and requires the .js extension on local relative
   paths. Replace "type": "commonjs" with "type": "module" in package.json and
   run this in a separate file (or comment out sections 2 and 3 first).
   ============================================================================ */
// import { sum, mul, g } from "./math.js";
// console.log("sum:", sum(2, 4));
// console.log("mul:", mul(3, 6));
// console.log("value of g:", g);
//
// import { generate } from "random-words";
// console.log(generate());