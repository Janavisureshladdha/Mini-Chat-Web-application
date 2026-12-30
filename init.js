const mongoose = require('mongoose');
const chat=require("./models/chat.js");

main().then(()=>{
    console.log("connection successful!");
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allchats=[
{
    from:"aman",
    to:"sarvesh",
    message:"Hello",
    created_at: new Date()
},
  { from: "rahul", to: "priya", message: "Hey, how are you?", created_at: new Date("2026-10-01T10:00:00") },
  { from: "priya", to: "rahul", message: "I'm good! What about you?", created_at: new Date("2026-10-01T10:05:00") },
  { from: "amit", to: "neha", message: "Are you coming to college today?", created_at: new Date("2026-10-02T08:30:00") },
  { from: "neha", to: "amit", message: "Yes, I'll be there by 9.", created_at: new Date("2026-10-02T08:35:00") },
  { from: "sahil", to: "riya", message: "Did you complete the assignment?", created_at: new Date("2026-10-03T14:00:00") },
  { from: "riya", to: "sahil", message: "Almost done!", created_at: new Date("2026-10-03T14:10:00") },
  { from: "arjun", to: "kavya", message: "Let's meet at the library.", created_at: new Date("2026-10-04T11:00:00") },
  { from: "kavya", to: "arjun", message: "Sure, see you there.", created_at: new Date("2026-10-04T11:15:00") },
  { from: "rohan", to: "isha", message: "Can you send me the notes?", created_at: new Date("2026-10-05T16:00:00") },
  { from: "isha", to: "rohan", message: "Yes, I'll send them soon.", created_at: new Date("2026-10-05T16:10:00") },
  { from: "dev", to: "meera", message: "Happy birthday!", created_at: new Date("2026-10-06T09:00:00") },
  { from: "meera", to: "dev", message: "Thank you so much!", created_at: new Date("2026-10-06T09:15:00") },
  { from: "karan", to: "simran", message: "Did you watch the match?", created_at: new Date("2026-10-07T20:00:00") },
  { from: "simran", to: "karan", message: "Yes, it was amazing!", created_at: new Date("2026-10-07T20:20:00") },
  { from: "varun", to: "ananya", message: "What is the homework for tomorrow?", created_at: new Date("2026-10-08T18:00:00") },
  { from: "ananya", to: "varun", message: "We have to submit the DBMS assignment.", created_at: new Date("2026-10-08T18:10:00") },
  { from: "aditya", to: "sneha", message: "Are you free this weekend?", created_at: new Date("2026-10-09T12:00:00") },
  { from: "sneha", to: "aditya", message: "Yes, what's the plan?", created_at: new Date("2026-10-09T12:15:00") },
  { from: "manav", to: "diya", message: "Thanks for helping me!", created_at: new Date("2026-10-10T17:00:00") },
  { from: "diya", to: "manav", message: "You're welcome!", created_at: new Date("2026-10-10T17:05:00") }

];

chat.insertMany(allchats);

