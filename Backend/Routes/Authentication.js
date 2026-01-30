const jwt = require("jsonwebtoken");
const express = require("express");
const router = express.Router();

const authToken = (req, res) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (err) {
    return res.status(400).json({ error: "Invalid token." });
  }
};

router.get("/", authToken, (req, res) => {
  res.json({ message: "Protected route accessed" });
});
module.exports = router;