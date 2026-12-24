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

const bookSchema = mongoose.Schema({
    title:{
    type: String,
    required: true,
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:[0,"price can't be -ve"],
    },
    discount:{
        type:Number,
        default:5,
    },
    category:{
        type:String,
        enum:["fictional","non-fictional"],
    },
    genre:[String],

});

const Book = mongoose.model("Book",bookSchema);

Book.findByIdAndUpdate("6b2cfefef1f51a07a061305f",{price:-99},{runValidators:true})
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err.errors.price.properties.message);
});


// let book1 = new Book({
//     title:"ek thi malika",
//     price :199,
//     category:"fictional",
//     genre:["horror","fictional","hindi"],
// });
// book1.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });