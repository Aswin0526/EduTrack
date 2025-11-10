import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { useNavigate } from "react-router-dom";

function Uheader({ isAdmin, classSection, username, role, children }) {
  const navigate = useNavigate();
  const SCHOOL_NAME = "RESERVE BANK STAFF QUARTERS SCHOOL";
  const MOTO = "EDUCATE - ENRICH - EMPOWER";
  const [sidemenu, setsidemenu] = useState(false);
  const sidemenuRef = useRef(null);
  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 12 },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, type: "spring", stiffness: 100 },
    }),
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: role ? "/TDASHBOARD" : "/PDASHBOARD",
      icon: <AiFillDashboard />,
    },
    classSection && {
      name: "Upload Marks",
      path: "/marksUpload",
      icon: <GrUpgrade />,
    },
    classSection && {
      name: "Manage Students",
      path: "/studentmanage",
      icon: <FaChildren />,
    },
    classSection && {
      name: "Update Marks",
      path: "/UpdateMarks",
      icon: <FaChildren />,
    },
    isAdmin === 1 && {
      name: "Manage Teachers",
      path: "/teachermanage",
      icon: <FaChalkboardTeacher />,
    },
    {
      name: "Sign Out",
      action: () => {
        localStorage.removeItem("token");
        window.location.reload();
      },
      icon: <FaSignOutAlt />,
      hoverClass: "hover:bg-red-400",
    },
  ].filter(Boolean); // Remove false/undefined items

  return (
    <div className="relative w-full h-screen flex flex-col gap-2">
      <div
        className="Uheader flex align-middle justify-center items-center
     p-5 border-2 border-gray-300 rounded-xl m-2
     shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
      >
        <div className="mr-auto flex items-center gap-3">
          <div className="logo w-[70px] h-[70px]">
            <img
              className="bg-violet-500 w-32 h-20 p-2 rounded-lg"
              alt="School Logo"
            />
          </div>
          <div className="title text-md md:text-lg lg:text-xl text-violet-800">
            <h2 className="schname">SCHOOL NAME</h2>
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

          <AnimatePresence>
            {sidemenu && (
              <motion.div
                className="menu absolute mt-2 flex flex-col align-middle items-center justify-center border-2 
            border-gray text-sm lg:text-lg rounded-lg rounded-tr-none bg-white right-5 min-w-60 gap-1 shadow-lg"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={menuVariants}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
              >
                <motion.div className="p-0 flex flex-col w-full">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      className={`flex items-center align-middle gap-2 w-full p-3 pl-4 pr-4 
                  hover:bg-violet-100 hover:text-violet-800 hover:cursor-pointer 
                  ${
                    window.location.pathname === item.path
                      ? "bg-violet-400 text-white"
                      : "bg-white"
                  } ${item.hoverClass || ""}`}
                      onClick={() => {
                        setsidemenu(false);
                        if (item.action) {
                          item.action();
                        } else {
                          navigate(item.path);
                        }
                      }}
                      variants={itemVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      {item.icon}
                      {item.name}
                    </motion.div>
                  ))}

                  {/* Signed-in User Info */}
                  <motion.div
                    className="flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4 text-sm text-black"
                    variants={itemVariants}
                    custom={menuItems.length}
                  >
                    SignIn AS:{" "}
                    <span className="ml-1 font-bold">{username}</span>
                    <span className="ml-auto text-xl hover:scale-110 hover:bg-gray-100 rounded-2xl">
                      <MdOutlineLockReset
                        onClick={() => navigate("/PassChange")}
                      />
                    </span>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {/* desktop nav */}
      <div className="w-full h-full flex overflow-hidden">
        <div
          className="w-[25%] hidden lg:flex flex-col max-h-full border-2 border-gray-200 m-4 
        shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-xl gap-3"
        >
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-center align-middle gap-2 w-full p-4 rounded-xl
              hover:bg-violet-100 hover:text-violet-800 hover:cursor-pointer transition-all
              ${
                window.location.pathname === item.path
                  ? "bg-violet-400 text-white"
                  : "bg-white"
              } ${item.hoverClass || ""}`}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  navigate(item.path);
                }
              }}
            >
              {item.icon}
              {item.name}
            </div>
          ))}

          {/* Signed-in User Info */}
          <div className="flex items-center align-middle gap-2 w-full p-2 pl-4 pr-4 text-sm text-black mt-auto">
            SignIn AS: <span className="ml-1 font-bold">{username}</span>
            <span className="ml-auto text-xl hover:scale-110 hover:bg-gray-100 rounded-2xl">
              <MdOutlineLockReset onClick={() => navigate("/PassChange")} />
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
