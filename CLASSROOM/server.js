const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");

const sessionOptions = {
        secret : "mysupersecretstring", 
        resave : false , 
        saveUninitialized : true
    };
app.use(session(sessionOptions));
app.use(flash());


 app.get("/register",(req,res)=>{
    let {name = "annoymous"} = req.query;
    req.session.name = this.name;
    res.send(name);
 });

 app.get("/hello",(req,res)=>{
    res.send(`hello , ${req.session.name}`);
 });

app.listen(3000 , ()=>{
    console.log("server is listning to port 3000");
});