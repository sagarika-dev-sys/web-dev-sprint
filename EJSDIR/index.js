const express = require("express");
const app = express();
const port = 3001;
const path = require("path");

app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/js")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname, "/views"));

app.get("/",(req,res)=>{
    let diceval = Math.floor(Math.random() * 8)+1;
    res.render("rolldice.ejs" , {diceval});
});
app.get("/hello",(req,res)=>{
    res.send("hello!");
});

//  instagram :
app.get("/ig/:username",(req,res)=>{
    const instaData = require("./data.json");
    // let followers = ["sagarika","babloo","tanisha"]; // used when learnt abt loop
    // let{ username }= req.params;
    // res.render("instagram.ejs",{username,followers});
    let { username } = req.params;
    let data = instaData[username];
    console.log(data);
    res.render("instagram.ejs",{data});
});


app.listen(port,()=>{
  console.log(`listening to port ${port}`);
});