# Modules 37 & 38 — SQL (Structured Query Language)

## 1. What is a Database? & Core Terminology
* **Database:** A collection of data stored in a format that can be easily accessed, managed, and updated.
* **Why use databases?**
  * Can store large volumes of data efficiently.
  * Built-in features like security, access control, and scalability.
  * Easier to insert, update, query, or delete data compared to flat files.
* **Core Relational Terms:**
  * **Relation** = Table (rows + columns)
  * **Tuple** = Single row (one record)
  * **Attribute** = Single column (one field)
  * **Schema** = Design/blueprint of the **whole table or database** (column names, data types, keys, and constraints — not just a single column)

---

## 2. SQL vs. NoSQL

| Feature | SQL (Relational Database) | NoSQL (Non-Relational Database) |
| :--- | :--- | :--- |
| **Data Model** | Tables / Relations (rows & columns) | Documents, key-value pairs, graphs, wide-column |
| **Schema** | Structured / fixed schema | Flexible / dynamic schema |
| **Examples** | MySQL, Oracle, PostgreSQL | MongoDB, Cassandra, Neo4j |

* **SQL (Structured Query Language):** The programming language used to interact with relational databases. *(Mental model from lecture: HTML = structure, CSS = style, JS = functionality → SQL = interacting with databases.)*

---

## 3. Database Queries

| Command | Syntax | Example |
| :--- | :--- | :--- |
| **Create DB** | `CREATE DATABASE db_name;` | `CREATE DATABASE student;` |
| **Create DB safely** | `CREATE DATABASE IF NOT EXISTS db_name;` | `CREATE DATABASE IF NOT EXISTS student;` |
| **Select active DB** | `USE db_name;` | `USE student;` |
| **Drop DB** | `DROP DATABASE db_name;` | `DROP DATABASE xyz_company;` |
| **Drop DB safely** | `DROP DATABASE IF EXISTS db_name;` | `DROP DATABASE IF EXISTS xyz_company;` |
| **List all DBs** | `SHOW DATABASES;` | `SHOW DATABASES;` |
| **List tables in DB** | `SHOW TABLES;` | `SHOW TABLES;` |

### Full Starter Script (Create DB + Table + Insert + Read)
```sql
DROP DATABASE IF EXISTS xyz_company;
CREATE DATABASE IF NOT EXISTS student;
USE student;

CREATE TABLE employee (
    id INT,
    name VARCHAR(30),
    age INT
);

INSERT INTO employee
VALUES
(101, 'ADAM', 23),
(102, 'BOB', 24);

SELECT * FROM employee;
SHOW TABLES;
```
*(Single quotes `'ADAM'` are standard SQL; MySQL default mode also accepts double quotes `"ADAM"`.)*

---

## 4. Data Types (MySQL)

| Data Type | Description | Usage | Example Value |
| :--- | :--- | :--- | :--- |
| **`CHAR`** | Fixed-length string (0–255 characters); pads unused space | `CHAR(50)` | `'IN'`, `'CSE'` |
| **`VARCHAR`** | Variable-length string (slide notes 0–255; modern MySQL supports up to 65,535 bytes per row depending on charset) | `VARCHAR(50)` | `'adam@yahoo.in'` |
| **`BLOB`** | Binary Large Object (0–65,535 bytes for standard `BLOB`) | `BLOB(1000)` / `BLOB` | Raw image/file bytes |
| **`INT`** | Standard integer (`-2,147,483,648` to `2,147,483,647`) | `INT` | `200`, `-45` |
| **`TINYINT`** | Small integer (`-128` to `127` signed) | `TINYINT` | `21`, `-128` |
| **`BIGINT`** | Very large integer (`-9,223,372,036,854,775,808` to `9,223,372,036,854,775,807`) | `BIGINT` | `9876543210123` |
| **`BIT`** | Stores `x`-bit binary value (`x` from 1 to 64) | `BIT(2)` | `b'10'` |
| **`FLOAT`** | Decimal number (single precision; ~7 decimal digits, 23-bit mantissa) | `FLOAT` | `7.58` |
| **`DOUBLE`** | Decimal number (double precision; ~15–16 decimal digits, 53-bit mantissa) | `DOUBLE` | `3.14159265358979` |
| **`BOOLEAN`** | Boolean value `0` (false) or `1` (true) — alias for `TINYINT(1)` in MySQL | `BOOLEAN` | `TRUE` / `1`, `FALSE` / `0` |
| **`DATE`** | Date as `YYYY-MM-DD` (`1000-01-01` to `9999-12-31`) | `DATE` | `'2026-12-23'` |
| **`YEAR`** | 4-digit year (`1901` to `2155`, plus `0000`) | `YEAR` | `2026` |

### `UNSIGNED` Modifier
* Removes negative values and shifts the range upward to double positive capacity.
* **`TINYINT` (signed):** `-128` to `127` → `-129` and `+128` throw an out-of-range error.
* **`TINYINT UNSIGNED`:** `0` to `255` (great for columns like `age`).

```sql
CREATE TABLE age_demo (
    signed_val TINYINT,
    age TINYINT UNSIGNED
);
```

---

## 5. Table Queries Overview
Core operations on tables: **`CREATE`**, **`INSERT`**, **`UPDATE`**, **`ALTER`**, **`TRUNCATE`**, **`DELETE`** (plus **`SELECT`** for reading).

### `CREATE TABLE`
**Syntax** *(note: no trailing comma after the last column definition)*:
```sql
CREATE TABLE table_name (
    column_name1 datatype constraint,
    column_name2 datatype constraint
);
```

**Example (from lecture `User` table):**
```sql
CREATE TABLE user (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    followers INT DEFAULT 0,
    following INT DEFAULT 0
);

INSERT INTO user (id, name, email, followers, following)
VALUES
(1, 'Adam', 'adam@yahoo.in', 123, 145),
(2, 'Bob', 'bob123@gmail.com', 200, 200),
(3, 'Casey', 'casey@email.com', 300, 306),
(4, 'Donald', 'donald@gmail.com', 200, 105);
```

---

## 6. Constraints & Keys

### Constraints (Rules for Column Data)

| Constraint | Purpose | Example |
| :--- | :--- | :--- |
| **`NOT NULL`** | Column cannot store `NULL` values | `id INT NOT NULL` |
| **`UNIQUE`** | All values in the column must be distinct | `email VARCHAR(100) UNIQUE` |
| **`DEFAULT`** | Assigns a fallback value when omitted during `INSERT` | `salary INT DEFAULT 25000` |
| **`CHECK`** | Restricts allowed values using a condition | `CONSTRAINT age_check CHECK (age >= 18 AND city = 'Delhi')` |
| **`PRIMARY KEY`** | Makes a column `UNIQUE` + `NOT NULL` (one PK per table) | `PRIMARY KEY (id)` |
| **`FOREIGN KEY`** | Links a column to another table's PK to preserve referential integrity | `FOREIGN KEY (cust_id) REFERENCES customer(id)` |

**Example combining constraints:**
```sql
CREATE TABLE temp (
    id INT NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT,
    city VARCHAR(50),
    salary INT DEFAULT 25000,
    CONSTRAINT age_check CHECK (age >= 18 AND city = 'Delhi'),
    PRIMARY KEY (id)
);
```

### Primary Key (PK) vs. Foreign Key (FK)
Keys are special columns used to identify rows and connect tables.

| Feature | Primary Key (PK) | Foreign Key (FK) |
| :--- | :--- | :--- |
| **Role** | Column (or set of columns) that uniquely identifies each row | Column (or set of columns) referring to a PK in another table |
| **Duplicates?** | Not allowed (must be unique) | Allowed |
| **`NULL` values?** | Not allowed (`NOT NULL`) | Allowed |
| **Count per table** | Exactly 1 PK (single or composite) | Multiple FKs allowed |

**Foreign Key Example:**
```sql
CREATE TABLE customer (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    cust_id INT,
    FOREIGN KEY (cust_id) REFERENCES customer(id)
);
```

---

## 7. Inserting & Reading Data (`INSERT`, `SELECT`)

### `INSERT INTO`
**With explicit column names (recommended — safe even if column order changes):**
```sql
INSERT INTO table_name (colname1, colname2)
VALUES
(col1_v1, col2_v1),
(col1_v2, col2_v2);
```
```sql
INSERT INTO employee (id, name, age)
VALUES
(103, 'CASEY', 25),
(104, 'DONALD', 26);
```

**Without column names (values must match table column order exactly):**
```sql
INSERT INTO employee
VALUES (105, 'EVE', 22);
```

### `SELECT`
```sql
-- Specific columns
SELECT name, age FROM employee;

-- All columns
SELECT * FROM employee;
```

---

## 8. `WHERE` Clause & Operators
Filters rows based on conditions **before** any grouping:
```sql
SELECT col1, col2 FROM table_name WHERE conditions;
```

### A. Arithmetic Operators (`+`, `-`, `*`, `/`, `%`)
```sql
SELECT name, age + 1 AS next_year_age FROM employee;
SELECT id, followers - following AS net_gain FROM user;
SELECT id, followers * 2 AS doubled FROM user;
SELECT id, followers / 2 AS halved FROM user;
SELECT id, followers % 2 AS is_odd FROM user;
```

### B. Comparison Operators (`=`, `!=`, `>`, `>=`, `<`, `<=`)
```sql
SELECT * FROM user WHERE followers = 200;
SELECT * FROM user WHERE followers != 200;
SELECT * FROM user WHERE followers > 200;
SELECT * FROM user WHERE followers >= 200;
SELECT * FROM user WHERE following < 200;
SELECT * FROM user WHERE following <= 145;
```

### C. Logical Operators (`AND`, `OR`, `NOT`, `IN`, `BETWEEN`, `LIKE`, `ALL`, `ANY`)
```sql
-- AND (both must be true)
SELECT * FROM user WHERE followers >= 200 AND following <= 200;

-- OR (either condition true)
SELECT * FROM user WHERE name = 'Adam' OR name = 'Donald';

-- NOT (negates condition)
SELECT * FROM user WHERE NOT name = 'Bob';

-- IN (matches any value in list)
SELECT * FROM user WHERE name IN ('Adam', 'Casey');

-- BETWEEN (inclusive range)
SELECT * FROM user WHERE followers BETWEEN 150 AND 300;

-- LIKE (pattern matching: % = any chars, _ = single char)
SELECT * FROM user WHERE email LIKE '%@gmail.com';

-- ANY (true if comparison holds for at least one subquery value)
SELECT name FROM user WHERE followers > ANY (SELECT following FROM user);

-- ALL (true if comparison holds for every subquery value)
SELECT name FROM user WHERE followers >= ALL (SELECT following FROM user);
```

### D. Bitwise Operators (`&`, `|`)
```sql
-- Bitwise AND (&): e.g., 5 & 3 -> 1 (0101 & 0011 = 0001)
SELECT 5 & 3 AS bitwise_and;

-- Bitwise OR (|): e.g., 5 | 3 -> 7 (0101 | 0011 = 0111)
SELECT 5 | 3 AS bitwise_or;
```

---

## 9. `LIMIT`, `ORDER BY`, Aggregate Functions, `GROUP BY` & `HAVING`

### `LIMIT` (Upper cap on number of returned rows/tuples)
```sql
SELECT name, followers FROM user LIMIT 2;
```

### `ORDER BY` (Sort ascending `ASC` or descending `DESC`)
```sql
SELECT name, followers FROM user ORDER BY followers ASC;
SELECT name, followers FROM user ORDER BY followers DESC;
```

### Aggregate Functions (Compute across rows, return a single value)

| Function | Meaning | Example |
| :--- | :--- | :--- |
| **`COUNT()`** | Total number of rows (or non-`NULL` values) | `SELECT COUNT(id) FROM user;` |
| **`MAX()`** | Largest value | `SELECT MAX(followers) FROM user;` |
| **`MIN()`** | Smallest value | `SELECT MIN(followers) FROM user;` |
| **`SUM()`** | Sum of numeric values | `SELECT SUM(followers) FROM user;` |
| **`AVG()`** | Average of numeric values | `SELECT AVG(followers) FROM user;` |

*(Slide example: `SELECT max(marks) FROM student;`)*

### `GROUP BY` (Group rows with identical values into summary rows)
Generally paired with an aggregate function:
```sql
SELECT age, COUNT(id) AS emp_count
FROM employee
GROUP BY age;
```

### `HAVING` (Filter groups *after* grouping)
```sql
SELECT age, COUNT(id) AS emp_count
FROM employee
GROUP BY age
HAVING COUNT(id) >= 1;
```
* **`WHERE` vs. `HAVING`:**
  * **`WHERE`** filters **individual rows** in the table *before* grouping.
  * **`HAVING`** filters **grouped summary rows** *after* `GROUP BY` (grouping is required for `HAVING` in standard usage).

### General Clause Order in a `SELECT` Query
1. **`SELECT`** column(s)
2. **`FROM`** table_name
3. **`WHERE`** condition *(row filter)*
4. **`GROUP BY`** column(s)
5. **`HAVING`** condition *(group filter)*
6. **`ORDER BY`** column(s) `ASC` | `DESC`
7. **`LIMIT`** number *(optional)*

**Combined example:**
```sql
SELECT age, COUNT(id) AS total_emp
FROM employee
WHERE age >= 22
GROUP BY age
HAVING COUNT(id) >= 1
ORDER BY age ASC
LIMIT 5;
```

---

## 10. Modifying & Deleting Data (`UPDATE`, `DELETE`, `TRUNCATE`)

### `UPDATE` (Modify existing rows)
```sql
UPDATE employee
SET age = 25, name = 'ADAM SMITH'
WHERE id = 101;
```
*(In MySQL Workbench, running `UPDATE` or `DELETE` without a primary key column in `WHERE` triggers Safe Updates Error 1175 unless you run `SET SQL_SAFE_UPDATES = 0;` first.)*

### `DELETE` (Remove existing rows)
```sql
DELETE FROM employee
WHERE id = 102;
```
*(Omitting `WHERE` deletes **all rows** in the table — check carefully before executing!)*

### `TRUNCATE` (Delete all data inside a table, keep schema)
```sql
TRUNCATE TABLE employee;
```

### `DELETE` vs. `TRUNCATE` vs. `DROP`

| Command | Removes Rows? | Keeps Table Structure? | Supports `WHERE`? |
| :--- | :---: | :---: | :---: |
| **`DELETE FROM tbl`** | Yes (selected or all) | Yes | Yes |
| **`TRUNCATE TABLE tbl`** | Yes (all rows) | Yes | No |
| **`DROP TABLE tbl`** | Yes (all rows) | No (deletes table itself) | No |

---

## 11. `ALTER TABLE` (Change Table Schema)

| Action | Syntax | Example |
| :--- | :--- | :--- |
| **Add column** | `ALTER TABLE tbl ADD COLUMN col datatype constraint;` | `ALTER TABLE employee ADD COLUMN city VARCHAR(30) DEFAULT 'Raipur';` |
| **Drop column** | `ALTER TABLE tbl DROP COLUMN col;` | `ALTER TABLE employee DROP COLUMN city;` |
| **Rename table** | `ALTER TABLE tbl RENAME TO new_tbl;` | `ALTER TABLE employee RENAME TO staff;` |
| **Change column (rename + type/constraint)** | `ALTER TABLE tbl CHANGE COLUMN old new new_type new_constraint;` | `ALTER TABLE staff CHANGE COLUMN age emp_age TINYINT UNSIGNED;` |
| **Modify column (type/constraint only)** | `ALTER TABLE tbl MODIFY col new_type new_constraint;` | `ALTER TABLE staff MODIFY name VARCHAR(50) NOT NULL;` |



# Module 39 — Backend 5: Node with SQL (`delta_app`)

## 1. Connecting Backend to SQL (Architecture)
* **Request flow:**
  `Client (Frontend / Browser)` ⇄ `Server (Express APIs)` → **`mysql2` package** → **`SQL Database (MySQL)`**
* Express handles routes and renders EJS views; `mysql2` acts as the bridge that opens a connection, sends SQL queries from JS, and returns rows/results in callbacks.
* **Packages used in this module:** `express`, `ejs`, `mysql2`, `@faker-js/faker`, and `method-override` (for `PATCH` and `DELETE` HTML forms).
* **`connection.end()` rule:** Use it at the end of a **standalone, one-shot script** (like bulk seeding) so the Node script exits cleanly. Do **not** call it at top level inside an Express server file, or it closes the connection before route requests arrive.

## 2. Four Ways to Work with MySQL
1. **MySQL Workbench** — Visual GUI for inspecting schemas, tables, and running queries manually.
2. **`mysql2` package (in Node.js)** — Connects your Express server/API routes directly to MySQL from JavaScript.
3. **MySQL CLI** — Terminal client for quick database/table commands.
4. **`.sql` files (`schema.sql`)** — Store reusable `CREATE TABLE` / schema scripts in one file to initialize or rebuild tables cleanly.

## 3. `@faker-js/faker` & What Our Bulk-Insert Script Did
* **Why Faker?** Generates realistic mock data (UUIDs, usernames, emails, passwords) so you can populate a test database quickly instead of typing rows by hand.
* **Step-by-step summary of the 100-user seed script** *(code saved separately in project folder)*:
  1. Imported `faker` from `@faker-js/faker` and the `mysql2` driver.
  2. Opened a single connection to the local `delta_app` MySQL database on `localhost` using `mysql.createConnection(...)` (keep the password in `.env` rather than committing it).
  3. Defined a helper function (`getRandomUser`) that returns a 4-element array representing one user row: `[uuid, username, email, password]`.
  4. Wrote a bulk parameterized query using a single `?` placeholder: `INSERT INTO user (id, username, email, password) VALUES ?`.
  5. Looped 100 times to push 100 generated user arrays into a parent `data` array (creating an array of arrays).
  6. Called `connection.query(q, [data], callback)` — wrapping `data` inside `[data]` is what tells `mysql2` to expand all 100 sub-arrays into multi-row `VALUES (...), (...), ...` safely.
  7. Logged either the error message (`err.message`) on failure or the insert result object (affected rows, etc.) on success.
  8. Called `connection.end()` to close the one-time seeding connection cleanly after queuing the query.

## 4. `delta_app` Express + MySQL Routes

| Method & Route | Purpose | SQL Operation | View / Response |
| :--- | :--- | :--- | :--- |
| **`GET /`** | Fetch & show total number of users | `SELECT count(*) FROM user` → read `result[0]["count(*)"]` | Renders `home.ejs` with `{ count }` |
| **`GET /user`** | Fetch & display all users (`id`, `username`, `email`) | `SELECT id, username, email FROM user` *(slide used `SELECT *`)* | Renders `users.ejs` with `{ data }` |
| **`GET /user/:id/edit`** | Show edit-username form for one user (asks for password) | `SELECT * FROM user WHERE id = ?` | Renders edit form EJS (`edit.ejs`) |
| **`PATCH /user/:id`** | Update username if entered password matches DB password | Verify password, then `UPDATE user SET username = ? WHERE id = ?` | Redirects to `/user` (or error text on mismatch) |
| **`GET /user/new`** *(HW 1)* | Show form to add a new user | — | Renders `new.ejs` |
| **`POST /user`** *(HW 1)* | Insert a newly submitted user into DB | `INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)` | Redirects to `/user` |
| **`GET /user/:id/delete`** *(HW 2)* | Show confirm-delete form (asks for email & password) | `SELECT * FROM user WHERE id = ?` | Renders `delete.ejs` |
| **`DELETE /user/:id`** *(HW 2)* | Delete user only if email & password match DB record | Verify email + password, then `DELETE FROM user WHERE id = ?` | Redirects to `/user` |

*(Place `GET /user/new` **above** `GET /user/:id/...` if you ever add a `GET /user/:id` route so `"new"` is not captured as an `:id` parameter.)*

## 5. Key Gotchas & Best Practices for Node + SQL
* **Handle DB errors inside the callback, not outer `try/catch`:**
  ```js
  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("some error occurred");
    }
    res.render("users.ejs", { data: result });
  });
  ```
* **Always use `?` placeholders:** Pass values as a separate array argument (`[id]`, `[newUsername, id]`, or `[data]` for bulk inserts) instead of inserting `${req.body...}` directly into SQL strings, preventing syntax bugs and SQL injection.
* **Form middleware for `PATCH` & `DELETE`:** Register `express.urlencoded({ extended: true })` and `methodOverride("_method")` above routes, then submit edit/delete forms with `method="POST"` and `?_method=PATCH` or `?_method=DELETE`.
* **Column name & casing match:** Double-check that template keys (like `result[0]["count(*)"]` or `user.password`) match the exact column/alias name returned by MySQL (`SELECT count(*) AS count` makes reading `result[0].count` cleaner).