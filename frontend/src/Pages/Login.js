import React, { useState, useRef } from "react";
import "./Login.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Login({ handleLogin }) {
  const navigate = useNavigate();

  const [CTL, setCTL] = useState(true);
  const [TL, setTL] = useState(false);
  const [PL, setPL] = useState(false);

  const handleB1 = () => {
    setCTL(true);
    setTL(false);
    setPL(false);
  };

  const handleB2 = () => {
    setCTL(false);
    setTL(true);
    setPL(false);
  };

  const handleB3 = () => {
    setCTL(false);
    setTL(false);
    setPL(true);
  };

  const CT_username = useRef();
  const CT_password = useRef();

  const handleSubmitCT = async (e) => {
    e.preventDefault();
    const CT_USERNAME = CT_username.current.value;
    const CT_PASSWORD = CT_password.current.value;

    try {
      const response = await fetch("http://localhost:4060/CTlogin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: CT_USERNAME,
          password: CT_PASSWORD,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Login successful!");
        handleLogin();
        const CLASS = data.class;
        const SECTION = data.section;
        navigate("/CTDashboard", { state: { CLASS, SECTION } });
      } else {
        alert(`Login failed: ${data}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error with the login process.");
    }
  };

  const T_username = useRef();
  const T_password = useRef();

  const handleSubmitT = async (e) => {
    e.preventDefault();
    const T_USERNAME = T_username.current.value;
    const T_PASSWORD = T_password.current.value;

    try {
      const response = await fetch("http://localhost:4060/Tlogin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: T_USERNAME,
          password: T_PASSWORD,
        }),
      });

      const data = await response.json();
      console.log(data);
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/TDASHBOARD";
      } else {
        alert(`Login failed: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error.message);
      alert("There was an error with the login process.");
    }
  };

  return (
    <div className="nav">
      <div className="logincard">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>

        <div className="buttons">
          <button className={`b1 ${CTL ? "change" : ""}`} onClick={handleB1}>
            CTL
          </button>
          <button className={`b2 ${TL ? "change" : ""}`} onClick={handleB2}>
            TL
          </button>
          <button className={`b3 ${PL ? "change" : ""}`} onClick={handleB3}>
            PL
          </button>
        </div>

        <div className="links">
          <div className={`l1 ${CTL ? "" : "hidden"}`}>
            <h5>Class Teacher Login</h5>
            <form onSubmit={handleSubmitCT}>
              <input
                ref={CT_username}
                type="text"
                name="username"
                placeholder="Username*"
                required
              />
              <input
                type="password"
                ref={CT_password}
                name="pass"
                placeholder="Password*"
                required
              />
              <input type="submit" value="Login" />
            </form>
          </div>

          <div className={`l2 ${TL ? "" : "hidden"}`}>
            <h5>Teacher's Login</h5>
            <form onSubmit={handleSubmitT}>
              <input
                ref={T_username}
                type="text"
                name="username"
                placeholder="Username*"
                required
              />
              <input
                ref={T_password}
                type="password"
                name="pass"
                placeholder="Password*"
                required
              />
              <input type="submit" value="Login" />
            </form>
          </div>

          <div className={`l3 ${PL ? "" : "hidden"}`}>
            <h5>Parent's Login</h5>
            <form>
              <input
                type="text"
                name="username"
                placeholder="Username*"
                required
              />
              <input
                type="password"
                name="pass"
                placeholder="Password*"
                required
              />
              <input type="submit" value="Login" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
