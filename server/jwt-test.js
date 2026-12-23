const jwt = require("jsonwebtoken")
require("dotenv").config();

const token = jwt.sign(
    {userId: 123,
    emailId: "test@example.com"
    }, process.env.JWT_SECRET,{expiresIn: "1h"}
);
console.log(`Token: ${token}`);