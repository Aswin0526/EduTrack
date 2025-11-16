import React, { useEffect, useState } from "react";
import Layout from "../Components/Layout";
import { FaExchangeAlt } from "react-icons/fa";

const PassChange = () => {
  const [oldPassword, setoldPassword] = useState("");
  const [newPassword, setnewPassword] = useState("");
  const [data, setdata] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const temp_data = await response.json();
      setdata(temp_data);
    };
    fetchData();
  }, []);

  const handleChange = async () => {
    if (oldPassword === "" || newPassword === "")
      return alert("Passwords cannot be empty.");
    if (newPassword.length < 7)
      return alert("Passwords must be atleast 6 characters long.");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/passChangeOwn`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldPassword,
            newPassword,
            id: data.id,
          }),
        }
      );
      const temp_data = await response.json();
      if (!response.ok) {
        alert(`Error:${temp_data.message}`);
      } else {
        alert(temp_data.message);
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Layout>
      <div className="flex flex-col  items-center p-7 lg:p-10">
        <div className="flex flex-col gap-3 mr-auto">
          <div className="flex flex-row items-center gap-6">
            <h1 className="text-violet-800 text-3xl font-bold">
              Password Change
            </h1>
          </div>
          <div className="p-5 flex flex-col gap-10">
            <div className="flex gap-3 items-center">
              <span className="text-xl">Old Password:</span>
              <input
                type="password"
                className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
                value={oldPassword}
                onChange={(e) => {
                  setoldPassword(e.target.value);
                }}
              />
            </div>
            <div className="flex gap-3 items-center">
              <span className="text-xl">New Password:</span>
              <input
                type="password"
                className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
                value={newPassword}
                onChange={(e) => {
                  setnewPassword(e.target.value);
                }}
              />
            </div>
            <div className="flex gap-3 items-center">
              <button
                className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200
             hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                onClick={handleChange}
              >
                <FaExchangeAlt className="text-2xl" />
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PassChange;
