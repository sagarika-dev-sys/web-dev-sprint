const express = require("express");
const router = express.Router();

// post routes 
// index-users:
router.get("/",(req,res)=>{
  res.send("Get for posts");
});

// Show - users :
router.get("/:id",(req,res)=>{
  res.send("Get for show posts");
});

// Post - users :
router.post("/",(req,res)=>{
  res.send("post for posts");
});

// Delete - users:
router.delete("/:id",(req,res)=>{
  res.send("Get for posts");
});


module.exports = router;