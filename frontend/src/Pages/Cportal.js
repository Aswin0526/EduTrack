import Uheader from "../Components/Uheader";
import Main from "../Components/Main";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import not_allowed from "../assets/ERROR_404.png";

function Cportal() {
  const location = useLocation();
  const { CLASS, SECTION } = location.state || {};
  const [data, setdata] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/tdata", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const temp_data = await response.json();
      setdata(temp_data);
    };
    fetchData();
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => {
      alert("Do not refresh the page");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="cportal">
      {data && (
        <Uheader
          isAdmin={data.isAdmin}
          classSection={data.classSection}
          username={data.username}
        />
      )}
      {data && data.classSection !== null ? (
        <Main CLASS={CLASS} SECTION={SECTION} />
      ) : (
        <div className="w-full h-screen flex flex-col justify-center items-center">
          <img
            src={not_allowed}
            className="w-[600px] h-[600px] scale-50 lg:scale-100"
          />
          <span className="text-lg md:text-xl lg:text-2xl">
            Error 404 Page not found:(
          </span>
        </div>
      )}
      <Ufooter />
    </div>
  );
}

export default Cportal;
