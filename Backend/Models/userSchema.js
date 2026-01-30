const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true,},
  lastName: { type: String, required: true,},
  email: { type: String, required: true, unique: true,lowercase: true},
  password: { type: String, required: true },
  name: { type: String},
  age: { type: Number},
});

module.exports = mongoose.model("User", userSchema);
