import React, { useState, useRef } from "react";
import "./Login.css";
import logo from "../assets/logo.png";

function Login({ handleLogin }) {
  const [TL, setTL] = useState(true);
  const [PL, setPL] = useState(false);

  const handleB2 = () => {
    setTL(true);
    setPL(false);
  };

  const handleB3 = () => {
    setTL(false);
    setPL(true);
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
          <button className={`b2 ${TL ? "change" : ""}`} onClick={handleB2}>
            TL
          </button>
          <button className={`b3 ${PL ? "change" : ""}`} onClick={handleB3}>
            PL
          </button>
        </div>

        <div className="links">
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
