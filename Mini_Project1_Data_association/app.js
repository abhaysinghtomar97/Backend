const express = require('express');
const app = express();
const userModel = require('./models/user');
const postModel = require('./models/post');
const cookieParser =  require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

app.get("/", function(req, res) {
    res.render('index')
})
app.get("/login", function(req, res) {
    res.render('/login')
})
app.post("/register", async (req, res)=>{
    let {email, password, username, name, age }= req.body;
    if(Array.isArray(name)){
    name = name[0]; // OR name.join(" ")
}  
    
    let user = await userModel.findOne({email});
    if(user) return res.status(500).send("User Already Register");
    

    bcrypt.genSalt(10, (err, salt)=>{
        bcrypt.hash(password, salt, async (err, hash)=>{
            let user= await userModel.create({
                username,
                name,
                age,
                email,
                password: hash

            });
            let token = jwt.sign({email: email, userid: user._id}, "shhhh");
            res.cookie("token", token);
            res.send("Registered !")
        })

    })
});

app.post("/login",async function(req, res) {
    let {email, password }= req.body;
    
    
    let user = await userModel.findOne({email});
    if(!user) return res.status(500).send("Something Went Wrong");
    
    bcrypt.compare(password, user.password, function(err, result){
        if(result) res.status(200).send("You can Login") 
        else res.redirect("/login")
    })
    
})

app.get("/logout", function(req, res){
    res.cookie("token", "");
    res.redirect("/login");
});

app.listen(3000)