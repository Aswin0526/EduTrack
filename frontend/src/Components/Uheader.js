import React from "react";
import "./Uheader.css";
import logo from "../assets/logo.png";

function Uheader() {

    const SCHOOL_NAME = "RESERVE BANK STAFF QUARTERS SCHOOL"

    const MOTO = "EDUCATE - ENRICH - EMPOWER"

  return (
    <div className="Uheader">
      <div className="logo">
        <img src={logo} alt="" />
      </div>
      <div className="title">
        <h2 className="schname">{SCHOOL_NAME}</h2>
        <h4 className="schmoto">{MOTO}</h4>
      </div>
    </div>
  );
}

export default Uheader;
