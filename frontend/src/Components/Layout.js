import React, { useState, useEffect } from "react";
import Uheader from "./Uheader";
import Ufooter from "./Ufooter";
import not_allowed from "../assets/ERROR_404.png";
const Layout = ({ children }) => {
  const [data, setdata] = useState();
  const [RenderCondition, setRenderCondition] = useState();
  const Allowed_path = {
    Admin: ["/teachermanage", "/PassChange"],
    Teacher: ["/TDASHBOARD", "/PassChange"],
    ClassTeacher: [
      
      "/marksUpload",
     
      "/TDASHBOARD",
     
      "/PassChange",
      "/UpdateMarks",
    ,
      "/studentmanage",
    ],
    Principal: ["/teachermanage", "/TDASHBOARD", "/PassChange"],
    Parents: ["/PDASHBOARD", "/PassChange"],
  };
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
    if (data) {
      if (data.isAdmin == 1) {
        if (Allowed_path.Admin.includes(window.location.pathname)) {
          setRenderCondition(true);
        }
      }
      if (data.role === "Teacher") {
        if (Allowed_path.Teacher.includes(window.location.pathname)) {
          setRenderCondition(true);
        }
      }
      if (data.role === "ClassTeacher") {
        if (Allowed_path.ClassTeacher.includes(window.location.pathname)) {
          setRenderCondition(true);
        }
      }
      if (data.role === "Principal") {
        if (Allowed_path.Principal.includes(window.location.pathname)) {
          setRenderCondition(true);
        }
      }
      //for parents login
      if (!data.role) {
        if (Allowed_path.Parents.includes(window.location.pathname)) {
          setRenderCondition(true);
        } else setRenderCondition(false);
      }
    }
  }, [data]);
  return (
    <>
      {data && (
        <>
          {RenderCondition ? (
            <>
              <Uheader
                isAdmin={data.isAdmin}
                classSection={data.classSection}
                classesHandled={data.classesHandled}
                username={data.username}
                role={data.role}
                children={children}
              />
              <Ufooter />
            </>
          ) : (
            <>
              <Uheader
                isAdmin={data.isAdmin}
                classSection={data.classSection}
                username={data.username}
                role={data.role}
              >
                <div className="w-full h-full flex flex-col justify-center items-center">
                  <img
                    src={not_allowed}
                    className="w-[400px] h-[400px] scale-[60%] lg:scale-100"
                  />
                  <span className="text-lg md:text-xl lg:text-2xl">
                    Error 404 Page not found:(
                  </span>
                </div>
              </Uheader>
              <Ufooter />
            </>
          )}
        </>
      )}
    </>
  );
};

export default Layout;
