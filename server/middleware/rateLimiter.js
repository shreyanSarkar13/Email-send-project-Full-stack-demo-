const {rateLimit} = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: 30*60*1000,
    limit: 10,
    message:{
        success: false,
        message: "Too many requests. Try again after sometime"
    }
});

module.exports = limiter;