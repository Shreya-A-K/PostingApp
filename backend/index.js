const express= require("express");
const app= express();
const path = require("path");

const port = 8080;

app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "frontend", "views"));
app.use(express.static(path.join(__dirname,"..","frontend","public/css")));
app.use(express.static(path.join(__dirname,"..","frontend","public/js")));


app.listen(port, ()=>{
    console.log("App is listening...");
});

app.get("/",(req,res)=>{
    res.render("home");
});

let posts= [
    {
        id:"1a",
        username:"Shreya",
        content:"Hello the world is beautiful and so are you!"
    },
    {
        id:"2b",
        username:"Archana",
        content:"Good Morning!"
    },
    {
        id:"3c",
        username:"Manav",
        content:"Good afternoon!"
    },
    {   
        id:"4d",
        username:"Sunehri",
        content:"Believe and magic happens!"
    }
];

app.get("/posts",(req,res)=>{
    res.render("index",{posts});
});


app.get("/posts/new",(req,res)=>{
    res.render("form");
});

app.get("/posts/:id",(req,res)=>{
    let {id} =req.params;
    let post= posts.find((p)=> id== p.id );
    if (post){
        res.render("post",{post});
    }
    else{
        res.render("error",{msg:"Invalid post id"});
    }
    
});

app.post("/posts",(req,res)=>{
    console.log(req.body);
    newPost= {username: req.body.username,
        content : req.body.content}
    posts.push(newPost);
    res.redirect("/posts");
    
});

