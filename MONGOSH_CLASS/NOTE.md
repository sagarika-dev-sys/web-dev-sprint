# Module 41 — MongoDB (Part 1): Collections & CRUD in `mongosh`

## 1. Documents, Collections & BSON
* **Document:** MongoDB stores data in the form of **documents** (**BSON docs** — *Binary JSON*, which supports extra types like `ObjectId`, `Date`, etc., on top of JSON-like key–value pairs).
* **Collection:** MongoDB stores groups of documents inside **collections** (analogous to SQL tables, without a rigid fixed schema).
* **Lazy creation:** If a collection does not exist yet, MongoDB creates it automatically **when you first store data** in that collection.

```js
show collections
```

---

## 2. INSERT in DB

### `insertOne()`
Inserts a **single document** into a collection.
* **Syntax:** `db.collection.insertOne( <document> )`
* **Slide example:**
  ```js
  db.student.insertOne({ name: "adam", marks: 79 });
  db.student.find();
  ```
* **Bonus from practice (`insertMany()`):** Inserts multiple documents at once as an array:
  ```js
  db.student.insertMany([
    { name: "khushi", age: 19, roll: 93 },
    { name: "sagarika", followers: 840, following: 980, school: "nitrr" }
  ]);
  ```

---

## 3. FIND in DB

### Basic Read Syntax
| Command | What It Returns |
| :--- | :--- |
| `db.collection.find()` | Returns **all** documents in the collection (as a cursor) |
| `db.collection.find({ key: value })` | Returns **all** documents matching the filter (cursor) |
| `db.collection.findOne({ key: value })` | Returns only the **first** matching document object directly (or `null`) |

### Query Operators (Slide Q&A Examples)

| Question | Query | Operator Meaning |
| :--- | :--- | :--- |
| Find students where `marks > 75` | `db.student.find({ marks: { $gt: 75 } })` | `$gt` — greater than |
| Find students who live in Delhi **or** Mumbai | `db.student.find({ city: { $in: ["Delhi", "Mumbai"] } })` | `$in` — matches any value inside the array |
| Find students who scored `> 75` **or** live in Delhi | `db.student.find({ $or: [ { marks: { $gt: 75 } }, { city: "Delhi" } ] })` | `$or` — true if **at least one** condition object matches |

* **Quick operator reference:**
  * Comparison: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`
  * Logical: `$and`, `$or`, `$not` *(comma-separated keys like `{ roll: 93, name: "khushi" }` act as an implicit **AND**)*

---

## 4. UPDATE in DB

### `updateOne()`
Updates **at most a single document** matching the filter, even if multiple documents match.
* **Syntax:** `db.collection.updateOne( <filter>, <update>, <options> )`
* **Slide example:**
  ```js
  db.student.updateOne({ name: "adam" }, { $set: { marks: 99 } });
  ```
* **Key rule:** Always wrap updated fields in **`$set`** so untouched fields stay intact.
* **Bonus from practice (`updateMany()` & `replaceOne()`):**
  * `db.student.updateMany( <filter>, { $set: {...} } )` — updates **all** matching documents.
  * `db.student.replaceOne({ name: "adam" }, { name: "ram", marks: 67, state: "odisha" })` — overwrites the **entire** document except `_id` (drops any omitted fields like `age`).

---

## 5. Nesting (Querying Embedded Objects)
MongoDB documents can store nested objects inside fields:

```js
{
  _id: ObjectId("64fdfcad780181c3d03ec623"),
  name: "farah",
  performance: { marks: 88, grade: "A" }
}
```

* **Finding by a nested field (dot notation in quotes):**
  ```js
  db.student.findOne({ "performance.marks": 88 });
  ```
  *(Omitting quotes around `"performance.marks"` causes a `SyntaxError`. A top-level `{ marks: 88 }` query will **not** match `performance.marks`.)*

---

## 6. DELETE in DB

| Command | Syntax | What It Does | Example |
| :--- | :--- | :--- | :--- |
| **`deleteOne`** | `db.collection.deleteOne( <filter>, <options> )` | Deletes the **first** matching document | `db.student.deleteOne({ city: "bhilai" })` |
| **`deleteMany`** | `db.collection.deleteMany( <filter>, <options> )` | Deletes **all** matching documents | `db.student.deleteMany({ marks: { $lt: 40 } })` |
| **`dropDatabase`** | `db.dropDatabase()` | Deletes the **entire** active database | `db.dropDatabase()` |

* **Watch out:** `db.student.deleteMany({})` removes **every document** inside `student` while keeping the empty collection; `db.dropDatabase()` removes the whole database you are currently `use`-ing.

---

## 7. Quick Gotchas
* Filters must always be wrapped in curly braces `{}` (`find({ roll: 93 })`, not `find(roll: 93)`).
* Always close string quotes cleanly (`state: "odisha"`).
* Run `db.student.find()` after `updateOne` / `deleteOne` / `replaceOne` to confirm the exact documents changed.

# Module 42 — Mongoose (Part 1): Schemas, Models, CRUD & Validations

## 1. What is Mongoose?
* **Mongoose** is an **ODM (Object Data Modeling)** library that creates a connection and structured layer between **MongoDB** and the **Node.js** JavaScript runtime.
* **Connecting to local MongoDB:**
  ```js
  const mongoose = require("mongoose");

  main()
    .then(() => console.log("connected"))
    .catch((err) => console.log(err));

  async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
  }
  ```
* **Operation Buffering:** Mongoose lets you start defining and using models **immediately**, without waiting for `mongoose.connect()` to finish establishing the connection — it buffers operations and executes them once connected.

---

## 2. Schema & Models
* **Schema:** Defines the **shape** (fields, data types, and rules) of documents inside a collection.
  ```js
  const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
  });
  ```
* **Model:** A JS **class** compiled from a schema, used to construct, query, update, and delete documents.
  ```js
  const User = mongoose.model("User", userSchema);
  ```
  * **Naming rule:** Pass singular, capitalized name (`"User"`, `"Book"`) → Mongoose auto-creates the **lowercased, pluralized** collection in MongoDB (`users`, `books`).

---

## 3. CRUD Methods in Mongoose

### A. `INSERT` (Create)
* **Insert one (`doc.save()`):**
  ```js
  const user1 = new User({ name: "Adam", email: "adam@gmail.com", age: 43 });
  user1.save()
    .then((res) => console.log(res))
    .catch((err) => console.log(err));
  ```
* **Insert multiple (`Model.insertMany()`):**
  ```js
  User.insertMany([
    { name: "tony", email: "tony@gmail.com", age: 65 },
    { name: "peter", email: "peter@gmail.com", age: 35 },
    { name: "bruce", email: "bruce@gmail.com", age: 63 },
  ])
    .then((data) => console.log(data))
    .catch((err) => console.log(err));
  ```
  *(Comment out one-time seed/insert code after running so duplicates aren't re-inserted on every restart.)*

### B. `FIND` (Read)
* `Model.find()` returns a **Query object (thennable)** — *not* a true JS Promise, though it exposes `.then()` / `.catch()` and works with `await`.

| Method | Example | Returns |
| :--- | :--- | :--- |
| `Model.find()` | `User.find().then((data) => console.log(data))` | Array of all matching docs |
| `Model.find(filter)` | `User.find({ age: { $gte: 47 } }).then((data) => console.log(data))` | Filtered array of docs |
| `Model.findById(id)` | `User.findById("6b2cee9b1efab538597e50ff").then((res) => console.log(res))` | Single doc (or `null`) |

### C. `UPDATE`

| Method | Example | What It Returns / Key Option |
| :--- | :--- | :--- |
| `Model.updateOne(filter, update)` | `User.updateOne({ name: "Bruce" }, { age: 49 })` | Metadata (`acknowledged`, `matchedCount`, `modifiedCount`) |
| `Model.updateMany(filter, update)` | `User.updateMany({ age: { $gt: 45 } }, { age: 45 })` | Metadata for all matched docs |
| `Model.findOneAndUpdate(filter, update, opts)` | `User.findOneAndUpdate({ name: "bruce" }, { age: 87 }, { new: true })` | The document itself (`{ new: true }` returns the **updated** doc instead of the old one) |
| `Model.findByIdAndUpdate(id, update, opts)` | `Book.findByIdAndUpdate(id, { price: -99 }, { new: true, runValidators: true })` | Updated doc when `{ new: true }`; runs validations only with `{ runValidators: true }` |

### D. `DELETE`

| Method | Example | What It Returns |
| :--- | :--- | :--- |
| `Model.deleteOne(filter)` | `User.deleteOne({ name: "Adam" })` | Result object with `deletedCount` |
| `Model.deleteMany(filter)` | `User.deleteMany({ age: { $gt: 40 } })` | Result object with `deletedCount` |
| `Model.findByIdAndDelete(id)` | `User.findByIdAndDelete(id)` | The deleted document (or `null`) |
| `Model.findOneAndDelete(filter)` | `User.findOneAndDelete({ name: "Adam" })` | The deleted document (or `null`) |

---

## 4. Schema Validations & Error Handling
Schema validations act as **rules** enforced before saving data to MongoDB.

```js
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
  },
  price: {
    type: Number,
    min: [0, "price can't be -ve"],
  },
  discount: {
    type: Number,
    default: 5,
  },
  category: {
    type: String,
    enum: ["fictional", "non-fictional"],
  },
  genre: [String],
});

const Book = mongoose.model("Book", bookSchema);
```

### Common SchemaType Options
* **`type`** — Data type (`String`, `Number`, `[String]`, etc.)
* **`required`** — Field must be present (otherwise validation fails)
* **`default`** — Fallback value when omitted during creation
* **`min` / `max`** — Bounds for numbers (array form `[value, "custom error message"]`)
* **`enum`** — Restricts strings to an allowed list (e.g., `["fictional", "non-fictional"]`)

### Validation on Updates + Reading Custom Error Messages
* By default, Mongoose runs schema validators on **`save()` / `insertMany()`**, **not** on update queries (`updateOne`, `findByIdAndUpdate`, etc.). Always pass **`{ runValidators: true }`** when updating validated fields:
  ```js
  Book.findByIdAndUpdate(
    "6b2cfefef1f51a07a061305f",
    { price: -99 },
    { runValidators: true }
  )
    .then((res) => console.log(res))
    .catch((err) => {
      console.log(err.errors?.price?.properties?.message || err.message);
    });
  ```
* Pattern for reading a specific field's custom error message: `err.errors.<fieldName>.properties.message` (e.g., `err.errors.category.properties.message` or `err.errors.price.properties.message`).