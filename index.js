const e = require('express');
const express=require('express');
const path=require('path');
const app=express();
app.listen(3000,()=>{
    console.log("server started at port 3000");
});
app.set(express.static(path.join(__dirname,"/public")));
app.set('view engine','ejs');
app.set("views" ,path.join(__dirname,"/views"));

// app.get('/',(req,res)=>{
//     res.send("Hello World");
// });
// app.get("/ig/:username",(req,res)=>{
//     let {username}=req.params;
//     res.render("Insta.ejs",{username});

// })
app.get("/ig/:username",(req,res)=>{
     let {username}=req.params;
    const instaData=require('./data.json');
    let data=instaData[username];

res.render("Insta.ejs",{data});
});
