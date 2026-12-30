const express = require("express");
const app=express();

const mongoose = require('mongoose');

main().then(()=>{
    console.log("connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
})

const Employee= mongoose.model("Employee",userSchema);
// Employee.updateMany({age:{$lt:20}},{age:50}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

Employee.findOneAndUpdate({name:"Ironman"},{age:10}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
});

// Employee.updateOne({name:"Tony"},{age:45}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// Employee.find({age:{$gt:20}}).then((res)=>{
//     console.log(res);
// }).catch((err)=>console.log(err));

// Employee.insertMany([
//     {name:"Tony",email:"tony@gmail.com",age:25},
//     {name:"Batman",email:"batman@gmail.com",age:30},
//     {name:"Ironman",email:"ironman@gmail.com",age:35}
// ]).then((res)=>console.log(res));

// const emp2=new Employee({
//     name:"Eve",
//     email:"eve@yahoo.com",
//     age:20
// });

// emp2.save().then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });