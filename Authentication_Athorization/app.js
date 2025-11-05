const express = require('express');
const app = express();
const cookieParse = require('cookie-parser');
const path = require('path');
const userModel = require('./models/user');
const bcrypt = require('bcrypt');
var jwt = require('jsonwebtoken');


app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParse());


app.get("/", function (req, res) {
    res.render("index");
})
app.post("/create", function (req, res) {
    const { username, email, password, age } = req.body;

    bcrypt.genSalt(10, function (err, salt) {
        bcrypt.hash(password, salt,async function (err, hash) {
            
            const user =await userModel.create({
                username,
                email,
                password:hash,
                age
            })
            let token=jwt.sign({email}, "shhhhhh");
            res.cookie("token",token);

            res.send(user);
        });
        
    })
});
app.get("/logout", function (req, res) {
    res.cookie("token", "");
    res.redirect("/");
   
})
app.get("/login", function (req, res) {
    res.render("login");
   
})
app.post("/login",async function (req, res) {
    let user = await userModel.findOne({email: req.body.email})
    if(!user) res.send("Something went Wrong");
    
    // console.log(user.password , req.body.password);    i/p for comparision

    bcrypt.compare(req.body.password, user.password, function(err, result) {
        if(result){

            let token=jwt.sign({email : user.email}, "shhhhhh");
            res.cookie("token",token)
            res.send("Logged in Successfully");
        }else{
            res.send("Something went Wrong");
        }
    });
    
   
});

app.listen(3000, function () {
    console.log("Server started on port 3000");
})