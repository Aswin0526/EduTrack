import React, { useState, useRef } from "react";
import "./Login.css";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

function Login({ handleLogin }) {
  const Navigate = useNavigate();
  console.log(process.env.REACT_APP_API_URL);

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
    console.log(T_USERNAME, T_PASSWORD);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/Tlogin`, {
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

  const P_username = useRef();
  const P_password = useRef();
  //commenting out old login logic (aswin)
  // const handleSubmitP = async (e) => {
  //   e.preventDefault();
  //   const P_USERNAME = P_username.current.value;
  //   const P_PASSWORD = P_password.current.value;

  //   try {
  //     const response = await fetch("http://localhost:4060/Plogin", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         username: P_USERNAME,
  //         password: P_PASSWORD,
  //       }),
  //     });

  //     const data = await response.json();
  //     console.log(data);
  //     if (data.message === "Login successful") {
  //       const user_data = data.userdata;
  //       console.log(user_data);
  //       Navigate("/PDASHBOARD", {
  //         state: {
  //           student_name: user_data.student_name,
  //           username: user_data.username,
  //           roll_no: user_data.roll_no,
  //           student_class: user_data.student_class,
  //           section: user_data.section,
  //         },
  //       });
  //     } else {
  //       alert("Login failed");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error.message);
  //     alert("There was an error with the login process.");
  //   }
  // };
  const handleSubmitP = async (e) => {
    e.preventDefault();
    const P_USERNAME = P_username.current.value;
    const P_PASSWORD = P_password.current.value;

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/Plogin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: P_USERNAME,
          password: P_PASSWORD,
        }),
      });

      const data = await response.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/PDASHBOARD";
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
          <img className="bg-black-500 w-32 h-30 p-2 rounded-lg" alt="Logo" />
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
            <form onSubmit={handleSubmitP}>
              <input
                ref={P_username}
                type="text"
                name="username"
                placeholder="Username*"
                required
              />
              <input
                ref={P_password}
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
