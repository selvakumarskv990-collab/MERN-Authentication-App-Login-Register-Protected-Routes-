import React from "react";
import { useState } from "react";
import axios from "axios";

const Register = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/register", data)
      .then(() => {
        alert("register successfull");
        console.log(data);
        setData({
          firstName: "",
          lastName: "",
          email: "",
          password: "",
        });
      })
      .catch((err) => {
        alert(err.response.data.error);
        console.log(err);
      });
  };

  return (
    <div>
      <h1>Register Page</h1>
      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          type="text"
          placeholder="First Name"
          name="firstName"
          value={data.firstName}
          onChange={handleChange}
          required
        />
        <br />
        <label>Last Name</label>
        <input
          type="text"
          placeholder="Last Name"
          name="lastName"
          value={data.lastName}
          onChange={handleChange}
          required
        />

        <br />
        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={data.email}
          onChange={handleChange}
          required
        />

        <br />
        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          name="password"
          value={data.password}
          onChange={handleChange}
          required
        />

        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
