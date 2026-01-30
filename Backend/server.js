const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");

const cors = require("cors");

const register = require("./Routes/Register");
const login = require("./Routes/Login");
const auth = require("./Routes/Authentication");
const tables = require("./Routes/Tables");

const bodyParser = require("body-parser");

app.use(bodyParser.urlencoded());
app.use(bodyParser.json());+

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB Database");
  })
  .catch((err) => {
    console.log("Failed to connect to MongoDB", err);
  });

app.use("/auth", auth);

app.use("/register", register);

app.use("/login", login);

app.use("/tables", tables);


app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
