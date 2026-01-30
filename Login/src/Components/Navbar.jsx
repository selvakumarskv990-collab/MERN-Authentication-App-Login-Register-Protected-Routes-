import React from "react";
import {Link} from "react-router-dom";

const Navbar = (props) => {
  const onLogout = () => {
    // props.setLoginData({
    //   email: "",
    //   password: "",
    // });
    localStorage.removeItem("authToken");
    window.location.href = "/";
  };
  return (
    <div className="navbar">
      <button className="btn btn-success">Contact</button>
      <button className="btn btn-success">About</button>
      <button className="btn btn-success">Services</button>
      <Link to="/tables" className="btn btn-success">Tables</Link>
      <button onClick={onLogout} className="btn btn-danger">
        Logout
      </button>
    </div>
  );
};

export default Navbar;
