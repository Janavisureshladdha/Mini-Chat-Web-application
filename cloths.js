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
const clothSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true
    },
    price:{
        type:Number
    }
});

const Cloth = mongoose.model("Cloth",clothSchema);

const cloth3=new Cloth({
    title:"Jacket",
    brand:"Myntra",
    price:"600"
});

cloth3.save().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
})