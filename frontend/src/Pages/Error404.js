import React, { useState, useEffect } from "react";
import Ufooter from "../Components/Ufooter";
import Uheader from "../Components/Uheader";
import not_allowed from "../assets/ERROR_404.png";

const Error404 = () => {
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
  return (
    <div className="error404">
      {data && (
        <Uheader
          isAdmin={data.isAdmin}
          classSection={data.classSection}
          username={data.username}
        />
      )}
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <img
          src={not_allowed}
          className="w-[600px] h-[600px] scale-50 lg:scale-100"
        />
        <span className="text-lg md:text-xl lg:text-2xl">
          Error 404 Page not found:(
        </span>
      </div>
      <Ufooter />
    </div>
  );
};

export default Error404;
