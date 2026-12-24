const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express  = require("express");
const app = express();
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: process.env.DB_PASSWORD, // keep your local MySQL password here
});

const getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// Bulk insert example (uncomment once to seed 100 users, then comment back out):
// const insertQuery = 'INSERT INTO user (id, username, email, password) VALUES ?';
// const data = [];
// for (let i = 0; i < 100; i++) {
//   data.push(getRandomUser());
// }
// connection.query(insertQuery, [data], (err, result) => {
//   if (err) {
//     console.error('Insert error:', err.message);
//     return;
//   }
//   console.log('Inserted rows:', result.affectedRows);
// });

app.get("/",(req,res)=>{
  let q = "SELECT COUNT(*) AS count FROM user";
connection.query(q, (err, result) => {
  if (err) {
    console.error('Query error:', err.message);
    return res.status(500).send('Some error in DB');
  }
const count = result[0].count;
    console.log(count);
    res.render('home.ejs', { count });
  });


});

// USER ROUTE :
app.get("/user",(req,res)=>{
  let q = "SELECT * FROM user";
connection.query(q, (err, users) => {
  if (err) {
    console.error('Query error:', err.message);
    return res.status(500).send('Some error in DB');
  }
    res.render('showusers.ejs',{users});
  });

});

// EDIT ROUTE:
app.get('/user/:id/edit', (req, res) => {
  const { id } = req.params;
  const q = 'SELECT * FROM user WHERE id = ?';

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Query error:', err.message);
      return res.status(500).send('Some error in DB');
    }

    if (result.length === 0) {
      return res.status(404).send('User not found');
    }

    const user = result[0];
    console.log(user);
    res.render('edit.ejs', { user });
  });
});

// AFTER EDIT: UPDATE ROUTE 
app.patch("/user/:id",(req,res)=>{
  const { id } = req.params;
  const { password:formPass , username:newUsername } = req.body;

  if(!newUsername || !newUsername.trim()){
    return res.status(400).send("username can't be empty");
  }
  const q = 'SELECT * FROM user WHERE id = ?';

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Query error:', err.message);
      return res.status(500).send('Some error in DB');
    }

    if (result.length === 0) {
      return res.status(404).send('User not found');
    }

    const user = result[0];
    if(formPass!==user.password){
      return res.status(401).send("Wrong Pasword!");
    }

    const q2 = "UPDATE user SET username = ? WHERE id = ?";
    connection.query(q2,[newUsername.trim(),id],(updateErr)=>{
      if(updateErr){
        console.error("Update error:",updateErr.message);
        return res.status(500).send("Some error in DB");
      }
      res.redirect("/user");
    });
  });
});

// NEW USER FORM ROUTE
app.get('/user/new', (req, res) => {
  res.render('new.ejs');
});

// CREATE USER ROUTE
app.post('/user', (req, res) => {
  const { username, email, password } = req.body;

  if (!username?.trim() || !email?.trim() || !password) {
    return res.status(400).send('All fields are required');
  }

  const id = faker.string.uuid(); // already imported at the top of index.js
  const q = 'INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)';

  connection.query(q, [id, username.trim(), email.trim(), password], (err) => {
    if (err) {
      // Handles duplicate username/email if those columns have a UNIQUE constraint
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).send('Username or email already exists');
      }
      console.error('Insert error:', err.message);
      return res.status(500).send('Some error in DB');
    }

    res.redirect('/user'); // change to '/' if your /user list route isn't added yet
  });


});

// DELETE CONFIRMATION FORM ROUTE
app.get('/user/:id/delete', (req, res) => {
  const { id } = req.params;
  const q = 'SELECT id, username, email, password FROM user WHERE id = ?';

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Query error:', err.message);
      return res.status(500).send('Some error in DB');
    }

    if (result.length === 0) {
      return res.status(404).send('User not found');
    }
    const user = result[0];
    console.log(user);
    console.log(`Password for ${user.username}:`, user.password);

    res.render('delete.ejs', { user: { id: user.id, username: user.username, email: user.email },
   });
  });
});

// DELETE USER ROUTE
app.delete('/user/:id', (req, res) => {
  const { id } = req.params;
  const { password: formPass } = req.body;

  if (!formPass) {
    return res.status(400).send('Password is required');
  }

  const q = 'SELECT password FROM user WHERE id = ?';

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error('Query error:', err.message);
      return res.status(500).send('Some error in DB');
    }

    if (result.length === 0) {
      return res.status(404).send('User not found');
    }

    if (formPass !== result[0].password) {
      return res.status(401).send('Wrong Password!');
    }
    const q2 = 'DELETE FROM user WHERE id = ?';

    connection.query(q2, [id], (deleteErr) => {
      if (deleteErr) {
        console.error('Delete error:', deleteErr.message);
        return res.status(500).send('Some error in DB');
      }

      res.redirect('/user');
    });
  });
});


app.listen(8080,()=>{
  console.log("listening to port 8080");
});