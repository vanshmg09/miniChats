const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
.then((res) => {
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChat = [
    {
    from:"neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at:new Date()
    },
    {
    from:"rohit",
    to:"bob",
    msg:"Good Morning",
    created_at:new Date()
    },
    {
    from:"ramesh",
    to:"kartik",
    msg:"Good Night",
    created_at:new Date()
    },
    {
    from:"amol",
    to:"suresh",
    msg:"Good Afternoon",
    created_at:new Date()
    }
];

Chat.insertMany(allChat);
