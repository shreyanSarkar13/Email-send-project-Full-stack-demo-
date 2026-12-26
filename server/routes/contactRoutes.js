const express = require("express");
const router = express.Router();
const {submitContact} = require("../controllers/contactController");
const limiter = require("../middleware/rateLimiter");

router.post("/", limiter, submitContact);

module.exports = router;