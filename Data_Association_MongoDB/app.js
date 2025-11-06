const express = require('express');
const app = express();
const postModel = require("./Models/post")
const userModel = require("./Models/user");
 

app.get('/', function(req, res){
    res.send("Radhe Radhe !");
})

app.get("/create", async function(req, res) {
    let user = await userModel.create({
        username : "Abhay",
        email : "abhaysingh@com",
        age : 20,
        posts : []
    });
    res.send(user)
})


app.get("/post/create", async function(req, res) {
    let post = await postModel.create({
        postdata: "Hello Kyse ho sab",
        user : "690c99d57693334cd18f0fef",
        
    })
    let user = await userModel.findOne({_id : "690c99d57693334cd18f0fef"});
    user.posts.push(post._id);
    await user.save();
    res.send({post, user});
}) 
app.listen(3000)