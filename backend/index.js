const express= require("express");
const app= express();
const path = require("path");
const uuid= require("uuid");
const methodOverride= require("method-override");

const port = 8080;

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'))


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
        id:uuid.v4(),
        username:"Shreya",
        content:"Hello the world is beautiful and so are you!"
    },
    {
        id:uuid.v4(),
        username:"Archana",
        content:"Good Morning!"
    },
    {
        id:uuid.v4(),
        username:"Manav",
        content:"Good afternoon!"
    },
    {   
        id:uuid.v4(),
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

app.get("/posts/:id/edit",(req,res)=>{
    let post= posts.find((p)=> p.id === req.params.id);
    res.render("editForm",{post})
})

app.post("/posts",(req,res)=>{
    newId= uuid.v4();
    newPost= {id:newId, username: req.body.username,
        content : req.body.content}
    posts.push(newPost);
    res.redirect("/posts");
    
});

app.patch("/posts/:id",(req,res)=>{
    let newContent= req.body.content;
    let id= req.params.id;
    let post = posts.find((p) => p.id === id);
    post.content=newContent;
        
    res.redirect("/posts");
});

app.delete("/post/:id",(req,res)=>{
    let idx= -1;
    for (let i=0; i<posts.length; i++){
        let post= posts[i];
        if (post.id=== req.params.id){
            idx=i;
            break
        }
    }
    posts.splice(idx,1);
    res.redirect("/posts");

});

