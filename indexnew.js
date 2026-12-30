const express=require("express");
const app=express();
const mongoose = require('mongoose');
const path=require("path");
const chat=require("./models/chat.js");
const methodOverride=require("method-override");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
main().then(()=>{
    console.log("connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.get("/",(req,res)=>{
    res.send("I am on the main page");
})

app.get("/viewchats",async(req,res)=>{
    let chats= await chat.find();
    res.render("index.ejs",{chats});
})

app.get("/viewchats/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/viewchats",(req,res)=>{
    let{from,to,message}=req.body;
    let newChat=new chat({
        from : from,
        to : to,
        message : message,
        created_at : new Date()
    })
    newChat.save().then((res)=>{
        console.log("Chat is send");
    }).catch((err)=>{
        console.log(err);
    })
    res.redirect("/viewchats");
})

app.get("/viewchats/:id/edit",async(req,res)=>{
    let {id} =req.params;
    let editchat= await chat.findById(id);
    res.render("edit.ejs",{editchat});
})
app.patch("/viewchats/:id",async(req,res)=>{
    let {id} =req.params;
    let {message:newMessage}=req.body;
    let updatedChat = await chat.findByIdAndUpdate(
        id,
        {message:newMessage},
        { runValidators: true, new: true }
);
    console.log(newMessage);
    res.redirect("/viewchats");
})

app.delete("/viewchats/:id",async(req,res)=>{
    let {id} = req.params;
    let deletedChat=await chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/viewchats");
})
app.listen(8080,()=>{
    console.log("app is listening at port 8080");
})