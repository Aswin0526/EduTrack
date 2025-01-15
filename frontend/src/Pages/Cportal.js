import Uheader from "../Components/Uheader";
import Main from "../Components/Main";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState } from "react";
import not_allowed from "../assets/ERROR_404.png";
import Layout from "../Components/Layout";

function Cportal() {
  const [data, setdata] = useState();
  const [Class, setClass] = useState();
  const [Section, setSection] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/tdata", {
        headers: { Authorization: `Bearer ${token}` },
      });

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
            <Main CLASS={Class} SECTION={Section} />
          </div>
        </Layout>
      )}
    </>
  );
}

export default Cportal;
