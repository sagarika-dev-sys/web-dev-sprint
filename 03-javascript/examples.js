// // 1. let vs const (prefer const unless the value must change)
// let score = 10;
// score = 15;             // OK
// const pi = 3.14;
// // pi = 3.1415;         // TypeError: Assignment to constant variable

// // 2. Dynamic typing, null & undefined
// let data;
// console.log(data);      // undefined (declared, no value yet)
// data = null;
// console.log(data);      // null (intentionally empty)
// data = "JS";            // Changed type dynamically to String

// // 3. Arithmetic, Precedence & NaN
// console.log(2 + 3 * 4);       // 14 (* runs before +)
// console.log((2 + 3) * 4);     // 20 (() runs first)
// console.log(2 ** 3 ** 2);     // 512 (** is right-to-left: 2 ** 9)
// console.log(0 / 0);           // NaN
// console.log(typeof NaN);      // "number" (classic JS quirk)

// // 4. Unary operators (Pre vs Post increment)
// let a = 5;
// let b = a++;            // Post: b gets 5 first, THEN a becomes 6
// console.log(a, b);      // 6, 5

// let c = 5;
// let d = ++c;            // Pre: c becomes 6 first, THEN d gets 6
// console.log(c, d);      // 6, 6

// // 5. String indexing & concatenation
// let lang = "JavaScript";
// console.log(lang[0]);                 // "J"
// console.log(lang[lang.length - 1]);   // "t"
// console.log("Hello " + lang);         // "Hello JavaScript"


// // String Methods & Arrays

// // 1. String methods (Immutable — original never changes)
// let raw = "   I love Coding   ";
// console.log(raw.trim());                  // "I love Coding"
// console.log(raw.trim().toUpperCase());    // "I LOVE CODING" (method chaining)
// console.log(raw.indexOf("love"));         // 5 (-1 if not found)
// console.log(raw.trim().slice(2, 6));      // "love" (end index excluded)
// console.log(raw.trim().slice(-6));        // "Coding" (counts from end)
// console.log(raw.trim().replace("love", "do")); // "I do Coding"
// console.log("ha".repeat(3));              // "hahaha"

// // 2. Array mutability & add/remove methods
// let fruits = ["mango", "apple"];
// fruits[0] = "litchi";         // Mutable: ["litchi", "apple"]
// fruits.push("banana");        // Add to end   -> ["litchi", "apple", "banana"]
// fruits.pop();                 // Remove end   -> ["litchi", "apple"]
// fruits.unshift("kiwi");       // Add to start -> ["kiwi", "litchi", "apple"]
// fruits.shift();               // Remove start -> ["litchi", "apple"]

// // 3. Search, merge & reverse
// console.log(fruits.indexOf("apple"));   // 1
// console.log(fruits.includes("grape"));  // false
// let more = fruits.concat(["orange"]);   // New array: ["litchi", "apple", "orange"]
// more.reverse();                         // Mutates in place: ["orange", "apple", "litchi"]

// // 4. slice (non-mutating copy) vs splice (mutating edit)
// let colors = ["red", "yellow", "blue", "orange", "pink"];
// console.log(colors.slice(1, 4));        // ["yellow", "blue", "orange"] (colors unchanged)

// // splice(start, deleteCount, ...itemsToInsert)
// colors.splice(1, 2, "green", "black");  // Removes "yellow", "blue"; inserts "green", "black"
// console.log(colors);                    // ["red", "green", "black", "orange", "pink"]

// // 5. sort() gotcha
// let nums = [100, 25, 4, 1];
// console.log(nums.sort());               // [1, 100, 25, 4] (sorted as strings!)

// // 6. Array references & const arrays
// console.log([1] === [1]);               // false (different memory addresses)
// const arr = [1, 2];
// const copy = arr;
// copy.push(3);                           // Mutates the SAME array in memory
// console.log(arr);                       // [1, 2, 3]
// // arr = [9, 10];                       // TypeError (cannot reassign const reference)

// // 7. Nested (2D) array
// let board = [
//   ["X", null, "O"],
//   [null, "X", null],
//   ["O", null, "X"]
// ];
// console.log(board[0][2]);               // "O"




// // Loops (for, while, break, for-of, Todo Pattern)


// // 1. for loop (print odd numbers 1 to 9)
// for (let i = 1; i <= 9; i += 2) {
//   console.log(i); // 1, 3, 5, 7, 9
// }

// // 2. Nested for loop (multiplication table 1–2)
// for (let i = 1; i <= 2; i++) {
//   for (let j = 1; j <= 3; j++) {
//     console.log(`${i} x ${j} = ${i * j}`);
//   }
// }

// // 3. while loop + break
// let step = 1;
// while (step <= 5) {
//   if (step === 3) break;  // Stops immediately at 3
//   console.log("Step:", step); // 1, 2
//   step++;
// }

// // 4. Looping over nested arrays (classic index loop vs for-of)
// let heroes = [
//   ["ironman", "spiderman"],
//   ["batman", "flash"]
// ];

// // Index-based (use when you need i and j)
// for (let i = 0; i < heroes.length; i++) {
//   for (let j = 0; j < heroes[i].length; j++) {
//     console.log(heroes[i][j]);
//   }
// }

// // for-of (cleaner when you only need values)
// for (let team of heroes) {
//   for (let hero of team) {
//     console.log(hero);
//   }
// }


// // 1. Creating an object literal
// const post = {
//   username: "@sagarika",
//   content: "Revising JS fundamentals",
//   likes: 150,
//   tags: ["#js", "#webdev"],
//   1: "numeric key"
// };

// // 2. Accessing values (Dot vs Bracket notation & key conversion)
// console.log(post.likes);       // 150
// console.log(post["username"]); // "@sagarika"
// console.log(post[1]);          // "numeric key" (JS converts key 1 -> "1"; post.1 fails)

// let prop = "content";
// console.log(post[prop]);       // "Revising JS fundamentals" (variable lookup needs [])
// console.log(post.prop);        // undefined (looks literally for a key named "prop")

// // 3. Add, Update & Delete properties
// post.likes = 200;              // Update
// post.reposts = 12;             // Add new key
// delete post.tags;              // Delete key

// // 4. Nested objects (Object of Objects)
// const classInfo = {
//   aman: { grade: "A+", city: "Delhi" },
//   shradha: { grade: "A", city: "Pune" }
// };
// console.log(classInfo.shradha.city); // "Pune"

// // 5. Array of Objects (standard JSON/API shape)
// const students = [
//   { name: "Aman", marks: 94 },
//   { name: "Shradha", marks: 96 }
// ];
// console.log(students[1].name);       // "Shradha"

// // 6. Math object & Random integer formulas
// console.log(Math.abs(-12));          // 12
// console.log(Math.pow(2, 4));         // 16
// console.log(Math.floor(5.9));        // 5 (rounds down)
// console.log(Math.ceil(5.1));         // 6 (rounds up)

// // Random integer from 1 to 10
// let rand1to10 = Math.floor(Math.random() * 10) + 1;
// console.log("1-10:", rand1to10);

// // Random integer from min to max (e.g., 21 to 25)
// let min = 21, max = 25;
// let randRange = Math.floor(Math.random() * (max - min + 1)) + min;
// console.log("21-25:", randRange);


// // function with argumets
// function tableOfNum(num){
//   for(let i=1;i<=10;i++){
//     console.log(num*i);
//   }
// }
// tableOfNum(5);

// // this with arrow function and normal function
// const student ={
//     name :"sagarika",
//     mark: 90,
//     prop: this,
//     getName: function (){
//         console.log(this); //student object
//         return this.name;
//     },
//     getinfo1: function () {
//         setTimeout(()=> {
//             console.log(this); //student object
//         },3000);
//     },
//     getinfo2: function (){
//         setTimeout(function (){
//             console.log(this); //window object
//         },3000);
//     }
// };

// // ==========================================
// // 1. ARRAY METHODS — forEach
// // ==========================================
// const arr1 = [1, 2, 3];
// arr1.forEach((el) => {
//   console.log("forEach element:", el); // 1, 2, 3
// });

// const students = [
//   { name: "Aman", marks: 95 },
//   { name: "Sagarika", marks: 94.4 }
// ];
// students.forEach((student) => {
//   console.log(`${student.name}: ${student.marks}`);
// });

// // ==========================================
// // 2. MAP & FILTER
// // ==========================================
// const nums = [1, 2, 3, 4, 5, 6];

// // map -> transforms EVERY element (same length)
// const doubled = nums.map((el) => el * 2);
// console.log("map (doubled):", doubled); // [2, 4, 6, 8, 10, 12]

// // filter -> keeps ONLY elements where condition is true
// const evens = nums.filter((el) => el % 2 === 0);
// console.log("filter (evens):", evens); // [2, 4, 6]

// // ==========================================
// // 3. EVERY & SOME
// // ==========================================
// // every -> true ONLY if ALL elements pass (like &&)
// const allEven = [2, 4, 6].every((el) => el % 2 === 0);
// console.log("every (all even?):", allEven); // true

// // some -> true if AT LEAST ONE element passes (like ||)
// const hasEven = [1, 3, 4].some((el) => el % 2 === 0);
// console.log("some (any even?):", hasEven); // true

// // ==========================================
// // 4. REDUCE METHOD
// // ==========================================
// const values = [1, 2, 3, 4];
// const sumTotal = values.reduce((acc, el) => {
//   // Step 1: acc=1, el=2 -> 3
//   // Step 2: acc=3, el=3 -> 6
//   // Step 3: acc=6, el=4 -> 10
//   return acc + el;
// });
// console.log("reduce (sum):", sumTotal); // 10

// // ==========================================
// // 5. MAXIMUM IN ARRAY (using reduce)
// // ==========================================
// const scores = [1, 4, 2, 5, 9, 7, 2];
// const maxScore = scores.reduce((max, el) => {
//   return el > max ? el : max;
// });
// console.log("reduce (max):", maxScore); // 9

// // ==========================================
// // 6. PRACTICE Qs (Multiples of 10 & Minimum)
// // ==========================================
// // Q1: Check if all numbers in an array are multiples of 10
// const tens = [10, 20, 30, 40];
// const allMultOf10 = tens.every((el) => el % 10 === 0);
// console.log("All multiples of 10?:", allMultOf10); // true

// // Q2: Find the minimum number in an array
// const minScore = scores.reduce((min, el) => (el < min ? el : min));
// console.log("reduce (min):", minScore); // 1

// // ==========================================
// // 7. DEFAULT PARAMETERS
// // ==========================================
// function add(a, b = 2) {
//   return a + b;
// }
// console.log("add(5, 3):", add(5, 3)); // 8 (b = 3)
// console.log("add(5):", add(5));       // 7 (b defaults to 2)

// // ==========================================
// // 8. SPREAD (Function Calls & Strings)
// // ==========================================
// const spreadNums = [12, 4, 89, 2, 35];
// console.log("Math.min with spread:", Math.min(...spreadNums)); // 2
// console.log("Spread string:", ..."JS");                        // J S

// // ==========================================
// // 9. SPREAD (Array Literals)
// // ==========================================
// const oddNums = [1, 3, 5];
// const evenNums = [2, 4, 6];

// const allNums = [...oddNums, ...evenNums]; // Merges into a new independent array
// const chars = [..."hello"];                // Splits string into char array
// console.log("Merged arrays:", allNums);    // [1, 3, 5, 2, 4, 6]
// console.log("Chars array:", chars);        // ['h', 'e', 'l', 'l', 'o']

// // ==========================================
// // 10. SPREAD (Object Literals)
// // ==========================================
// const userData = { email: "sagarika@example.com", role: "student" };
// const userCopy = { ...userData, id: 101, country: "India" };
// console.log("Copied + extended object:", userCopy);

// // Spreading an array into an object uses indices as keys
// const arrToObj = { ...[10, 20, 30] };
// console.log("Array to Object:", arrToObj); // { '0': 10, '1': 20, '2': 30 }

// // ==========================================
// // 11. REST (Packing Arguments into an Array)
// // ==========================================
// function sumAll(...args) {
//   return args.reduce((acc, el) => acc + el);
// }
// console.log("Rest sumAll:", sumAll(10, 20, 30, 40)); // 100

// // Mixing regular parameter + rest (rest MUST be last)
// function minWithMsg(msg, ...args) {
//   const smallest = args.reduce((min, el) => (el < min ? el : min));
//   console.log(msg, smallest);
// }
// minWithMsg("Smallest value is:", 45, 12, 78, 5); // Smallest value is: 5

// // ==========================================
// // 12. DESTRUCTURING (Arrays — by Position)
// // ==========================================
// const runners = ["tony", "bruce", "peter", "steve", "natasha"];
// const [winner, runnerUp, ...others] = runners;

// console.log("Winner:", winner);     // "tony"
// console.log("Runner-up:", runnerUp); // "bruce"
// console.log("Others:", others);     // ["peter", "steve", "natasha"]

// // ==========================================
// // 13. DESTRUCTURING (Objects — by Key Name)
// // ==========================================
// const profile = {
//   name: "Sagarika",
//   age: 20,
//   username: "sagarika_dev",
//   password: "secret"
// };

// // Basic destructuring (matches exact key names)
// const { name, age } = profile;
// console.log("Basic obj destructure:", name, age); // "Sagarika" 20

// // Renaming (username -> user) + Default fallback (city)
// const { username: user, city = "Raipur" } = profile;
// console.log("Renamed + default:", user, city); // "sagarika_dev" "Raipur"


// callback hell :

// ==========================================
// MODULE 27 — ASYNC JS & PROMISES
// (Uncomment ONE section at a time to test)
// ==========================================

// ------------------------------------------
// 14. CALL STACK (test with Sources breakpoints)
// ------------------------------------------
// function one() {
//   return 1;
// }
// function two() {
//   return one() + one();
// }
// function three() {
//   // debugger; // Optional: force pause inside three()
//   let ans = two() + one();
//   console.log(ans);
// }
// three();

// ------------------------------------------
// 15. SINGLE-THREADED JS & EVENT LOOP ORDER
// ------------------------------------------
// console.log("1. Start");
//
// setTimeout(() => {
//   console.log("4. Macrotask (setTimeout 0ms)");
// }, 0);
//
// Promise.resolve().then(() => {
//   console.log("3. Microtask (Promise .then)");
// });
//
// console.log("2. End");
// // Output: 1. Start -> 2. End -> 3. Microtask -> 4. Macrotask

// ------------------------------------------
// 16. CALLBACK HELL — Nested changeColor
// (Requires an <h1> element in examples.html)
// ------------------------------------------
// const h1 = document.querySelector("h1");
//
// function changeColorCB(color, delay, nextColorChange) {
//   setTimeout(() => {
//     h1.style.color = color;
//     if (nextColorChange) nextColorChange();
//   }, delay);
// }
//
// changeColorCB("red", 1000, () => {
//   changeColorCB("blue", 1000, () => {
//     changeColorCB("yellow", 1000, () => {
//       changeColorCB("orange", 1000, () => {
//         console.log("All colors finished");
//       });
//     });
//   });
// });

// ------------------------------------------
// 17. BEFORE PROMISES — Callback Hell savetodb
// ------------------------------------------
// function savetodbCB(data, success, failure) {
//   let internetSpeed = Math.floor(Math.random() * 10) + 1;
//   console.log("int speed:", internetSpeed);
//   if (internetSpeed > 4) {
//     success();
//   } else {
//     failure();
//   }
// }
//
// savetodbCB(
//   "sagarika",
//   () => {
//     console.log("data1 saved");
//     savetodbCB(
//       "hello",
//       () => {
//         console.log("data2 saved");
//         savetodbCB(
//           "bye!",
//           () => {
//             console.log("data3 saved");
//           },
//           () => {
//             console.log("failure 3: weak connection");
//           }
//         );
//       },
//       () => {
//         console.log("failure 2: weak connection");
//       }
//     );
//   },
//   () => {
//     console.log("failure 1: weak connection");
//   }
// );

// ------------------------------------------
// 18. PROMISES — resolve/reject + .then() / .catch()
// ------------------------------------------
// function savetodb(data) {
//   return new Promise((resolve, reject) => {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     console.log("int speed:", internetSpeed); // Logged BEFORE resolve/reject
//     if (internetSpeed > 4) {
//       resolve("success: data was saved");
//     } else {
//       reject("failure: weak connection");
//     }
//   });
// }
//
// // Basic .then() / .catch()
// savetodb("sagarika")
//   .then(() => {
//     console.log("promise was resolved");
//   })
//   .catch(() => {
//     console.log("promise was rejected");
//   });

// ------------------------------------------
// 19. PROMISE CHAINING WITH DATA (result & error)
// (Uses savetodb from Section 18)
// ------------------------------------------
// savetodb("sagarika")
//   .then((result) => {
//     console.log("data1 saved.");
//     console.log("result of promise:", result);
//     return savetodb("hello"); // Must return next Promise
//   })
//   .then((result) => {
//     console.log("data2 saved.");
//     console.log("result of promise:", result);
//     return savetodb("bye!");
//   })
//   .then((result) => {
//     console.log("data3 saved.");
//     console.log("result of promise:", result);
//   })
//   .catch((error) => {
//     console.log("promise was rejected");
//     console.log("error of promise:", error);
//   });

// ------------------------------------------
// 20. changeColor WITH PROMISE CHAINING
// (Test in Console: let req = changeColor("red", 9000); req)
// ------------------------------------------
// const h1 = document.querySelector("h1");
//
// function changeColor(color, delay) {
//   return new Promise((resolve, reject) => {
//     if (!h1) return reject("<h1> element not found");
//     setTimeout(() => {
//       h1.style.color = color;
//       resolve("color changed");
//     }, delay);
//   });
// }
//
// ==========================================
// MODULE 28 — ASYNC/AWAIT, JSON, APIs & FETCH
// (Uncomment ONE section at a time with Ctrl + /)
// ==========================================

// ------------------------------------------
// 21. async KEYWORD (returns a Promise)
// ------------------------------------------
// // NOTE: throw exits immediately, so return "hello" below it is unreachable unless you comment out throw.
// async function greet() {                          // async makes greet() always return a Promise
//   throw "404 page not found";                     // Rejects the returned Promise with this value
//   return "hello";                                 // Would resolve the Promise with "hello" if reached
// }
// greet()                                           // Calls greet() and receives the returned Promise
// .then((result)=>{                                 // Runs if the Promise resolves (fulfilled)
//   console.log("resolved");                        // Logs resolution label
//   console.log(result);                            // Logs resolved value ("hello")
// })
// .catch((error)=>{                                 // Runs if the Promise rejects (throw happened)
//   console.log("rejected.");                       // Logs rejection label
//   console.log(error);                             // Logs rejected reason ("404 page not found")
// })

// ------------------------------------------
// 22. await KEYWORD — getNo()
// ------------------------------------------
// // NOTE: await pauses only its surrounding async function until the Promise settles.
// function getNo(){                                 // Returns a Promise that prints a random number after 1s
//   return new Promise((resolve,reject)=>{          // Creates Promise with resolve and reject callbacks
//     setTimeout(() => {                            // Waits 1000ms before executing callback
//       let num = Math.floor(Math.random() * 10) +1 ; // Random integer from 1 to 10
//       console.log(num);                           // Prints the generated number
//       resolve();                                  // Marks Promise fulfilled (with undefined) so next await resumes
//     }, 1000);
//   })
// }
// async function demo() {                           // Must be async to use await inside
//  await getNo();                                   // Runs 1st getNo(), waits 1s until resolved
//  await getNo();                                   // Runs 2nd getNo(), waits 1s until resolved
//  await getNo();                                   // Runs 3rd getNo(), waits 1s until resolved
// }
// demo();                                           // Starts demo() immediately

// ------------------------------------------
// 23. await KEYWORD — changeColor()
// ------------------------------------------
// // NOTE: Requires an <h1> element in examples.html.
// // NOTE: demo() is defined here without being called — type demo(); in Console to run it.
// const h1 = document.querySelector("h1");          // Selects the first <h1> element
//
// function changeColor(color, delay) {              // Returns a Promise that changes h1 color after delay
//   return new Promise((resolve, reject) => {       // Creates Promise object
//     if (!h1) return reject("<h1> element not found"); // Guards against missing <h1> and exits early
//     setTimeout(() => {                            // Schedules color change after delay ms
//       h1.style.color = color;                     // Updates <h1> text color
//       resolve("color changed");                   // Fulfills Promise with confirmation string
//     }, delay);
//   });
// }
//
// async function demo() {                           // Runs each color change sequentially
//    await changeColor("red",1000);                 // Changes to red after 1s, then waits
//    await changeColor("blue",1000);                // Changes to blue after 1s, then waits
//    await changeColor("yellow",1000);              // Changes to yellow after 1s, then waits
//     changeColor("orange",1000);                   // Fires orange after 1s (no await here, so demo() doesn't wait for it)
// }

// ------------------------------------------
// 24. HANDLING REJECTIONS — try / catch
// ------------------------------------------
// // NOTE: Requires an <h1> element in examples.html. Call demo(); in Console to run.
// // NOTE: reject() does not exit the setTimeout callback by itself, so lines below it still run unless you return.
// // NOTE: orange has no await, so try/catch here will not catch a rejection from orange.
// const h1 = document.querySelector("h1");          // Selects the first <h1> element
//
// function changeColor(color, delay) {              // Same color changer with random rejection chance
//   return new Promise((resolve, reject) => {       // Creates Promise object
//     setTimeout(() => {                            // Schedules execution after delay ms
//       let num = Math.floor(Math.random() * 5)+1;  // Random integer from 1 to 5
//       if(num>3){                                  // Rejects when num is 4 or 5 (40% chance)
//         reject("promise reject.");                // Marks Promise rejected (lines below still execute without return)
//       }
//       console.log(num);                           // Prints random number
//       h1.style.color = color;                     // Updates <h1> text color
//       console.log(`color changed to ${color}`);   // Logs color change message
//       resolve("color changed");                   // Ignored if Promise already rejected above
//     }, delay);
//   });
// }
//
// async function demo() {                           // Wraps awaited calls in try/catch
//   try{                                            // Monitors awaited Promises for rejection
//    await changeColor("red",1000);                 // Step 1: red (jumps to catch if rejected)
//    await changeColor("blue",1000);                // Step 2: blue (skipped if red rejected)
//    await changeColor("yellow",1000);              // Step 3: yellow (skipped if earlier step rejected)
//     changeColor("orange",1000);                   // Step 4: orange (not awaited, so rejection bypasses catch)
// } catch (err){                                    // Receives rejection value from any awaited call above
//   console.log(err);                               // Logs "promise reject."
// }
// }

// ------------------------------------------
// 25. JSON — Accessing JSON Data (JSON.parse)
// ------------------------------------------
// // NOTE: JSON.stringify(jsObj) does the reverse (JS object -> JSON string) and drops undefined values.
// let catfact = '{"fact":"After humans, mountain lions have the largest range of any mammal in the Western Hemisphere.","length":92}'; // Raw JSON string
//  let validRespone = JSON.parse(catfact);          // Parses JSON string into a usable JS object
//  console.log(validRespone.fact);                  // Accesses the "fact" property from the JS object

// ------------------------------------------
// 26. FIRST API REQUEST — fetch() with .then()
// ------------------------------------------
// // NOTE: fetch() returns a Promise for the Response; res.json() returns a 2nd Promise for parsed data.
// let url = "https://catfact.ninja/fact";           // API endpoint returning a random cat fact as JSON
// fetch(url)                                        // Sends async HTTP GET request; returns Promise -> Response
// .then((res)=>{                                    // Runs when response arrives (res = Response object)
//   return res.json();                              // Parses response body from JSON; returns 2nd Promise -> JS object
// })                                                // Passes that Promise to the next .then()
// .then((data)=>{                                   // Runs once 1st JSON parsing finishes (data = JS object)
//   console.log("data1 : ",data.fact);              // Logs first cat fact
//   return fetch(url);                              // Sends 2nd GET request and returns its Promise to the chain
// })                                                // Next .then() waits for the 2nd Response
// .then((res)=>{                                    // Runs when 2nd response arrives
//   return res.json();                              // Parses 2nd response body; returns Promise -> JS object
// })                                                // Passes parsed 2nd data to the next .then()
// .then((data2)=>{                                  // Runs once 2nd JSON parsing finishes
//   console.log("data2 : ",data2.fact);             // Logs second cat fact
// })                                                // End of success chain
// .catch((err)=>{                                   // Catches network/parse errors from any step above
//   console.log("error : ",err);                    // Logs the error
// })
//
// console.log("hello!!");                           // Runs synchronously FIRST, before fetch() finishes

// ------------------------------------------
// 27. API REQUEST — fetch() with async / await
// ------------------------------------------
// // NOTE: Call getFacts(); in Console (or add it below when testing) to trigger this request.
// // NOTE: fetch() rejects on network/CORS errors, not 404/500 responses (check res.ok in real apps).
// let url = "https://catfact.ninja/fact";           // API endpoint URL
// async function getFacts() {                       // Declares async function (returns a Promise)
//   try{                                            // Guards awaited API calls against errors/rejections
//   let res = await fetch(url);                     // Pauses until HTTP GET Response arrives
//   let fact = await res.json();                    // Pauses until body is parsed from JSON to JS object
//   console.log(fact.fact);                         // Prints the cat fact string
// } catch(err){                                     // Runs if fetch() or res.json() rejects/throws
//   console.log("error: ", err);                    // Logs caught error
// }
// console.log("bye!!");                             // Runs AFTER try/catch finishes (not before API responds)
// }

// ==========================================
// MODULE 29 — AXIOS, HEADERS & QUERY STRINGS
// (Uncomment ONE section at a time with Ctrl + /)
// ==========================================

// ------------------------------------------
// 28. AXIOS — GET Request (Dog Image API)
// ------------------------------------------
// // NOTE: Load the Axios CDN <script> above your JS file and include a <button> in HTML.
// // NOTE: Return value "no img" is only received if the click handler awaits getImg().
// let url2 = "https://dog.ceo/api/breeds/image/random";      // Random dog image JSON endpoint (not the /dog-api docs page)
// let btn = document.querySelector("button");                // Selects the <button> element
//
// btn.addEventListener("click",async ()=>{                   // Runs when button is clicked
//   getImg();                                                // Calls getImg() (add await + assign if you want the returned value)
// })
// async function getImg() {                                  // Fetches a random dog image URL via Axios
//   try{                                                     // Guards the async Axios request
//     let res = await axios.get(url2);                       // Sends GET request; Axios auto-parses JSON into res.data
//     console.log(res.data.message);                         // Logs the image URL stored in res.data.message
//   }
//   catch(err){                                              // Catches network or HTTP errors (4xx/5xx)
//     console.log("error :", err);                           // Logs the error details
//     return "no img";                                       // Fallback value if caller awaits getImg()
//   }
// }

// ------------------------------------------
// 29. AXIOS + HEADERS — Sending Accept Header (Dad Jokes API)
// ------------------------------------------
// // NOTE: Call getJokes(); in Console (or add it below when testing) to trigger this request.
// // NOTE: Without Accept: "application/json", icanhazdadjoke.com returns HTML instead of JSON.
// const url3= "https://icanhazdadjoke.com";                  // Base endpoint URL (not /api docs page)
//
// async function getJokes() {                                // Async function to fetch a random joke
//   try {                                                    // Guards the API request
//     const config = {headers : {Accept : "application/json"}}; // Request headers config object
//     let res = await axios.get(url3,config);                // Passes config as 2nd argument to axios.get()
//     console.log(res.data.joke);                            // Logs the joke string from parsed JSON
//   }
//   catch(err){                                              // Runs if the request fails
//     console.log(err);                                      // Logs error object
//
//   }
// }

// ------------------------------------------
// 30. QUERY STRING & STATE FILTER (Original Draft — See Bug Notes)
// ------------------------------------------
// NOTE: Requires <input>, <button>, <ul>, and Axios CDN script in HTML.
// NOTE: Original code preserved below — check the "BUG" comments before running (use fixed version from notes to run).
// const url4 = "http://universities.hipolabs.com/search?name=india";
// let ul = document.querySelector("ul");
// let btn = document.querySelector("button");

// btn.addEventListener("click", async () => {
//   let state = document.querySelector("input").value.trim().toLowerCase();
//   let colleges = await getUniversity();
//   let filtered = state
//     ? colleges.filter((clg) => {
//         let stateprovince = clg["state-province"];
//         return stateprovince && stateprovince.toLowerCase().includes(state);
//       })
//     : colleges;
//   console.log(filtered);
//   show(filtered);
// });

// function show(colleges) {
//   ul.innerText = "";
//   for (let clg of colleges) {
//     let li = document.createElement("li");
//     li.innerText = clg.name;
//     ul.appendChild(li);
//   }
// }

// async function getUniversity() {
//   try {
//     let res = await axios.get(url4);
//     return res.data;
//   } catch (err) {
//     console.log("error:", err);
//     return [];
//   }
// }