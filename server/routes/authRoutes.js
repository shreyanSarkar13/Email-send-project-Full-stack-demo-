const express = require("express");
const router = express.Router();
const {registerUser, loginUser, userList, getProfile} = require("../controllers/authControllers");
const authenticate = require("../middleware/authenticate")

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", userList);
router.get("/profile", authenticate, getProfile);

module.exports = router;