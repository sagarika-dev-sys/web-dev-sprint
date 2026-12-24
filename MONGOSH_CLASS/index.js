const mongoose = require('mongoose');

main()
.then(()=>{
    console.log("connected");
})
.catch((err)=>{
    console.log(err);
});


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age:Number,
});

const User = mongoose.model("User",userSchema); //model name = collection name = User
// delete method:

User.findOneAndDelete({name:"Adam"})
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
});


// // update mathod:

// User.findOneAndUpdate({name:"bruce"},{age:87},{new:true})
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// find method : 


// User.findById("6b2cee9b1efab538597e50ff")
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });


// // inserting many : 

// // *****once the inertion i done they are commented out ******
// // User.insertMany([
// //     {name:"tony",email:"tony@gmail.com",age:65},
// //     {name:"peter",email:"peter@gmail.com",age:35},
// //     {name:"bruce",email:"bruce@gmail.com",age:63}
// // ])
// // .then((res)=>{
// //     console.log(res);
// // })
// // .catch((err)=>{
// //     console.log(err);
// // });


// // inserting 1 :

// // const user1 = new User({
// //     name:"Adam",
// //     email:"adam@gmail.com",
// //     age: 43,
// // });

// // const user2 = new User({
// //     name:"Eve",
// //     email:"eve@gmail.com",
// //     age: 23,
// // });

// // user2.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });