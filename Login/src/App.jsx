import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Register from "./Components/Register.jsx";
import Login from "./Components/Login.jsx";
import Navbar from "./Components/Navbar.jsx";
import Home from "./Components/Home.jsx";
import Tables from "./Components/Tables.jsx";

function App() {
  const authToken = localStorage.getItem("authToken");

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {authToken ? (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/tables" element={<Tables />} />
          </>
        ) : (
          <Route path="/" element={<Login />} />
        )}

        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
