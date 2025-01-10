import Uheader from "../Components/Uheader";
import Main from "../Components/Main";
import Ufooter from "../Components/Ufooter";
import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";


function Cportal() {
  const location = useLocation();
  const { CLASS, SECTION } = location.state || {};
  useEffect(() => {
    const timer = setTimeout(() => {
      alert("Do not refresh the page");
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="cportal">
      <Uheader />
      <Main CLASS={CLASS} SECTION={SECTION} />
      <Ufooter />
    </div>
  );
}

export default Cportal;
