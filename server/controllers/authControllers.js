const {findUser, hashPassword, createUser, findUserById} = require("../services/authService");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();
const pool = require("../config/db")


const registerUser = async (req, res)=>{
    const{name, email, password} = req.body;
    if(typeof name !== "string" || typeof email !== "string" || typeof password !== "string" ){
        return res.status(400).json("");
    }
    if(!email.includes("@gmail.com")){
        return res.status(400).json("Enter valid email");
    }
    if(!name.trim() || !email.trim() || !password.trim()){
        return res.status(400).json("Missing required fields");
    }
    if(password.length < 8){
        return res.status(400).json("Password length has to be minimum 8 characters");
    }
    /*-----------------CHECK EXISTING USER-------------*/
    const existingUser = await findUser(email);
    if(existingUser){
        return res.status(509).json("Email already exists"); 
    }
    /*-----------------HASH PASSWORD-------------*/
    const hashedPassword = await hashPassword(password);
    console.log(`Hashed Password:${hashedPassword}`);
    /*-----------------CREATE USER-------------*/
    const user = await createUser({
        name: name.trim(),
        email: email.trim(),
        hashedPassword
    });
    res.status(201).json({
        message: "Registration Successful"
    });
}

const loginUser = async (req, res)=>{
    const{email, password} = req.body;
    const user = await findUser(email);
    if(!user){
        return res.status(401).json({
            status: "Please create an Account"
        });
    }
    //CHECK PASSWORD
    const checkPassword = await bcrypt.compare(password, user.password);
    if(!checkPassword){
        return res.status(401).json({
            status: "Login Failed"
        });
    }
    //GENERATE TOKEN
    const token = jwt.sign(
        {id: user.id},process.env.JWT_SECRET,{expiresIn:"1h"}
    );
    res.status(200).json({
        status: "Login Successful",
        token: token
    });
}

const userList = async (req, res)=>{
    const users = await pool.query(
        `select * from users`
    );
    if(!users){
        res.status(200).json({
            status: "No users found in Database"
        });
    }
    res.status(200).json({
        id: users.rows[0].id,
        name: users.rows[0].name
    });
    console.log(users.rows[0]);
}

const getProfile = async (req, res)=>{
    const id = req.user.id;
    const user = await findUserById(id);
    if(!user){
        return res.status(404).json({
            status: "User Not Found"
        });
    }
    res.status(200).json({
        status: "OK",
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at
    });
}

module.exports = {registerUser, loginUser, userList, getProfile};