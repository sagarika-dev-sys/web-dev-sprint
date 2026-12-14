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


