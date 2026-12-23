const jwt = require("jsonwebtoken");

const authenticate = async (req, res, next )=>{
    const existToken = req.headers.authorization;
    if(!existToken){
        return res.status(401).json({
            message: "Token Missing"
        });
    }
    const token = existToken.split(" ")[1];
    try{
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verifyToken;
        next();
    }
    catch(error){
        res.status(401).json({
            message: "Expired Token"
        });
    }
}

module.exports = authenticate;