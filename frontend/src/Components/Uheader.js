import React, { useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./Uheader.css";
import logo from "../assets/logo.png";
import { CiCircleMore } from "react-icons/ci";
import { FaChalkboardTeacher } from "react-icons/fa";
import { GrUpgrade } from "react-icons/gr";
import { FaSignOutAlt } from "react-icons/fa";
import { AiFillDashboard } from "react-icons/ai";
import { MdOutlineLockReset } from "react-icons/md";
import { FaChildren } from "react-icons/fa6";

function Uheader({ isAdmin, classSection, username, role, children }) {
  const SCHOOL_NAME = "RESERVE BANK STAFF QUARTERS SCHOOL";
  const MOTO = "EDUCATE - ENRICH - EMPOWER";
  const [sidemenu, setsidemenu] = useState(false);
  const sidemenuRef = useRef(null);

  return (
    <div className="relative w-full h-screen flex flex-col gap-2">
      <div
        className="Uheader flex align-middle justify-center items-center
     p-5 border-2 border-gray-300 rounded-xl m-2
     shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
      >
        <div className="mr-auto flex items-center gap-3">
          <div className="logo w-[70px] h-[70px]">
            <img src={logo} alt="School Logo" />
          </div>
          <div className="title text-md md:text-lg lg:text-xl text-violet-800">
            <h2 className="schname">{SCHOOL_NAME}</h2>
            <h4 className="schmoto">{MOTO}</h4>
          </div>
        </div>

        <div className="text-4xl relative rounded-2xl ml-auto hover:cursor-pointer">
          <CiCircleMore
            onClick={() => {
              setsidemenu(!sidemenu);
            }}
            className="hover:text-gray-500 hover:scale-110"
          />
          {sidemenu && (
            <div
              className="menu absolute mt-2 flex flex-col align-middle items-center justify-center border-2 
            border-gray text-sm lg:text-lg rounded-lg rounded-tr-none bg-white right-5 min-w-60 gap-1"
              ref={sidemenuRef}
            >
              <div
                className={`flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4 
             hover:bg-violet-400 hover:text-white hover:cursor-pointer 
             ${
               window.location.pathname === "/TDASHBOARD" ||
               window.location.pathname === "/PDASHBOARD"
                 ? "bg-violet-400 text-white"
                 : "bg-white"
             }`}
                onClick={() => {
                  setsidemenu(false);
                  window.location.href = role ? "/TDASHBOARD" : "/PDASHBOARD";
                }}
              >
                <AiFillDashboard />
                DashBoard
              </div>
              {classSection && classSection !== null && (
                <div
                  className={`flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4
                     hover:bg-violet-400 hover:text-white hover:cursor-pointer 
                     ${
                       window.location.pathname === "/marksUpload"
                         ? "bg-violet-400 text-white"
                         : "bg-white"
                     }`}
                  onClick={() => {
                    setsidemenu(false);
                    window.location.href = "/marksUpload";
                  }}
                >
                  <GrUpgrade />
                  Upload Marks
                </div>
              )}
              {classSection && classSection !== null && (
                <div
                  className={`flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4
                  hover:bg-violet-400 hover:text-white hover:cursor-pointer 
                  ${
                    window.location.pathname === "/studentmanage"
                      ? "bg-violet-400 text-white"
                      : "bg-white"
                  }`}
                  onClick={() => {
                    setsidemenu(false);
                    window.location.href = "/studentmanage";
                  }}
                >
                  <FaChildren />
                  Manage Students
                </div>
              )}
              {classSection && classSection !== null && (
                <div
                  className={`flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4
                  hover:bg-violet-400 hover:text-white hover:cursor-pointer 
                  ${
                    window.location.pathname === "/UpdateMarks"
                      ? "bg-violet-400 text-white"
                      : "bg-white"
                  }`}
                  onClick={() => {
                    setsidemenu(false);
                    window.location.href = "/UpdateMarks";
                  }}
                >
                  <FaChildren />
                  Update Marks
                </div>
              )}
              {isAdmin === 1 && (
                <div
                  className={`flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4
                  hover:bg-violet-400 hover:text-white hover:cursor-pointer 
                  ${
                    window.location.pathname === "/teachermanage"
                      ? "bg-violet-400 text-white"
                      : "bg-white"
                  }`}
                  onClick={() => {
                    setsidemenu(false);
                    window.location.href = "/teachermanage";
                  }}
                >
                  <FaChalkboardTeacher />
                  Manage teachers
                </div>
              )}
              <div
                className="flex items-center align-middle gap-2 w-full p-2 pl-4 
                  pr-4 hover:bg-red-400 hover:text-white hover:cursor-pointer"
                onClick={() => {
                  setsidemenu(false);
                  localStorage.removeItem("token");
                  window.location.reload();
                }}
              >
                <FaSignOutAlt />
                Sign Out
              </div>
              <div
                className="flex items-center align-middle gap-2 w-full p-2 pl-4 
                  pr-4 text-sm text-black"
              >
                SignInAS:
                <span className="ml-1 font-bold flex justify-center align-middle items-center">
                  {username}
                </span>
                <span className="ml-auto text-xl hover:scale-110 hover:bg-gray-100 rounded-2xl">
                  <MdOutlineLockReset
                    onClick={() => (window.location.href = "/PassChange")}
                  />
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* desktop nav */}
      <div className="w-full h-full flex overflow-hidden">
        <div
          className="w-[25%] hidden lg:flex flex-col max-h-full border-2 border-gray-200 m-4 
        shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-xl gap-3"
        >
          <div
            className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
             hover:bg-violet-400 hover:text-white hover:cursor-pointer
             ${
               window.location.pathname === "/TDASHBOARD" ||
               window.location.pathname === "/PDASHBOARD"
                 ? "bg-violet-400 text-white"
                 : "bg-white"
             }`}
            onClick={() => {
              window.location.href = role ? "/TDASHBOARD" : "/PDASHBOARD";
            }}
          >
            <AiFillDashboard />
            DashBoard
          </div>
          {classSection && classSection !== null && (
            <div
              className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
              hover:bg-violet-400 hover:text-white hover:cursor-pointer
              ${
                window.location.pathname === "/marksUpload"
                  ? "bg-violet-400 text-white"
                  : "bg-white"
              }`}
              onClick={() => {
                setsidemenu(false);
                window.location.href = "/marksUpload";
              }}
            >
              <GrUpgrade />
              Upload Marks
            </div>
          )}
          {classSection && classSection !== null && (
            <div
              className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
              hover:bg-violet-400 hover:text-white hover:cursor-pointer
              ${
                window.location.pathname === "/studentmanage"
                  ? "bg-violet-400 text-white"
                  : "bg-white"
              }`}
              onClick={() => {
                window.location.href = "/studentmanage";
              }}
            >
              <FaChildren />
              Manage Students
            </div>
          )}
          {classSection && classSection !== null && (
            <div
              className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
              hover:bg-violet-400 hover:text-white hover:cursor-pointer
              ${
                window.location.pathname === "/UpdateMarks"
                  ? "bg-violet-400 text-white"
                  : "bg-white"
              }`}
              onClick={() => {
                window.location.href = "/UpdateMarks";
              }}
            >
              <FaChildren />
              Update Marks
            </div>
          )}
          {isAdmin === 1 && (
            <div
              className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
              hover:bg-violet-400 hover:text-white hover:cursor-pointer
              ${
                window.location.pathname === "/teachermanage"
                  ? "bg-violet-400 text-white"
                  : "bg-white"
              }`}
              onClick={() => {
                window.location.href = "/teachermanage";
              }}
            >
              <FaChalkboardTeacher />
              Manage teachers
            </div>
          )}
          <div
            className="flex items-center align-middle gap-2 w-full p-4   text-lg rounded-xl
                 hover:bg-red-400 hover:text-white hover:cursor-pointer"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.reload();
            }}
          >
            <FaSignOutAlt />
            Sign Out
          </div>
          <div
            className="flex items-center align-middle gap-2 w-full p-2 pl-4 
                  pr-4 text-sm text-black mt-auto"
          >
            SignInAS:
            <span className="ml-1 font-bold flex justify-center align-middle items-center">
              {username}
            </span>
            <span className="ml-auto text-xl hover:scale-110 hover:bg-gray-100 rounded-2xl">
              <MdOutlineLockReset
                onClick={() => (window.location.href = "/PassChange")}
              />
            </span>
          </div>
        </div>
        <div
          className="w-full lg:w-[100%]  border-2 border-gray-200
        rounded-xl h-[95%] m-4 shadow-[0_3px_10px_rgb(0,0,0,0.2)] overflow-y-auto overflow-x-hidden"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Uheader;
