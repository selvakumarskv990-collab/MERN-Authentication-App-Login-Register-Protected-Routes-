const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

const User = require('../Models/userSchema');

router.post('/', async (req, res) => {
  const { email, password } = req.body;
  try {

    if (!email || !password) {
      res.status(400).json({ error: 'All fields are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid password" });
    }
    const jwtToken =jwt.sign({email:user.email,password:user.password},process.env.JWT_SECRET,{expiresIn:"2d"});
    res.status(200).json({ message: "Login successful", token: jwtToken });
  } catch (err) {
    res.status(500).json({ error: "Failed to login user" });
  }
});
module.exports = router;