import Uheader from "../Components/Uheader";
import Main from "../Components/Main";
import UploadMarks from "../Components/UploadMarks";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState } from "react";
import not_allowed from "../assets/ERROR_404.png";
import Layout from "../Components/Layout";
import UpdateMarks from "../Components/UpdateMarks";

function Cportal() {
  const [data, setdata] = useState();
  const [Class, setClass] = useState();
  const [Section, setSection] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log(response.data);

      const temp_data = await response.json();
      if (temp_data.classSection) {
        setClass(parseInt(temp_data.classSection.match(/^\d+/)[0], 10));
        setSection(temp_data.classSection.match(/[A-Za-z]$/)[0]);
      }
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
    <>
      {data && (
        <Layout
          isAdmin={data.isAdmin}
          classSection={data.classSection}
          username={data.username}
        >
          <div className="cportal">
            {data && data.classSection !== null ? (
              // <Main CLASS={Class} SECTION={Section} />
              <>
                <UploadMarks CLASS={Class} SECTION={Section} />
              </>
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
          </div>
        </Layout>
      )}
    </>
  );
}

export default Cportal;
