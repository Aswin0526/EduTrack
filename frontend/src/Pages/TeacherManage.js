import React, { useEffect } from "react";
import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import { IoIosCreate } from "react-icons/io";
import ColorToggleButton from "../Components/ColorToggleButton";
import not_allowed from "../assets/ERROR_404.png";
const TeacherManage = () => {
  const [toggler, settoggler] = React.useState("new");
  const [teacheroption, setteacheroption] = React.useState("Teacher");
  const [isAdmin, setisAdmin] = React.useState("NO");
  const [teachername, setteachername] = React.useState("");
  const [classteacher, setclassteacher] = React.useState("");
  const [username, setusername] = React.useState("");
  const [password, setpassword] = React.useState("");
  const [classhandled, setclasshandled] = React.useState("");
  const [data, setdata] = React.useState();
  useEffect(() => {
    const handletoggler = () => {
      setteacheroption("Teacher");
      setisAdmin("NO");
      setteachername("");
      setclassteacher("");
      setusername("");
      setpassword("");
      setclasshandled("");
    };
    handletoggler();
  }, [toggler]);
  function normalizeString(input) {
    return input.toUpperCase().replace(/\s+/g, "");
  }

  useEffect(() => {
    const Rolefunction = () => {
      if (teacheroption === "Teacher") {
        setclassteacher("");
      }
    };
    Rolefunction();
  }, [teacheroption]);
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
  const handleCreate = () => {
    const postData = async () => {
      if (
        teachername !== "" &&
        username !== "" &&
        password !== "" &&
        teacheroption !== "" &&
        classhandled !== ""
      ) {
        if (teacheroption === "ClassTeacher" && classteacher === "") {
          alert("Some adequate data is missing.");
          return;
        }
<<<<<<< HEAD
        const response = await fetch("http://localhost:5000/newteacher", {
=======
        if (teacheroption === "ClassTeacher" && classteacher.length > 3) {
          alert("Classteacher of: length should be less than 4 characters");
          return;
        }
        const response = await fetch("http://localhost:4060/newteacher", {
>>>>>>> b6e897bf6fe8d86150b24ed3ac97dbfeb628aa25
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ct_name: teachername,
            username: username,
            password: password,
            roles: teacheroption,
            isAdmin: isAdmin === "NO" ? 0 : 1,
            classhandled: normalizeString(classhandled),
            classteacher:
              classteacher === "" ? null : normalizeString(classteacher),
          }),
        });
        const temp_data = await response.json();
        if (temp_data.teacherId) {
          alert(`New teacher added with id:${temp_data.teacherId}`);
        } else {
          alert("Something is wrong please check for duplicate entry.");
        }
      } else {
        alert("Some data is inadequate.");
      }
    };
    postData();
  };
  const handleEdit = () => {
    const updateData = async () => {
      if (username !== "" && teacheroption !== "" && classhandled !== "") {
        if (teacheroption === "ClassTeacher" && classteacher === "") {
          alert("Some adequate data is missing.");
          return;
        }
<<<<<<< HEAD
        const response = await fetch("http://localhost:5000/updateTeacher", {
=======
        if (teacheroption === "ClassTeacher" && classteacher.length > 3) {
          alert("Classteacher of: length should be less than 4 characters");
          return;
        }
        const response = await fetch("http://localhost:4060/updateTeacher", {
>>>>>>> b6e897bf6fe8d86150b24ed3ac97dbfeb628aa25
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username,
            roles: teacheroption,
            isAdmin: isAdmin === "NO" ? 0 : 1,
            classhandled: normalizeString(classhandled),
            classteacher:
              classteacher === "" ? null : normalizeString(classteacher),
          }),
        });
        const temp_data = await response.json();
        alert(temp_data.message);
      } else {
        alert("Some adequate data is missing.");
      }
    };
    updateData();
  };
  return (
    <div className="">
      {data && (
        <Uheader
          isAdmin={data.isAdmin}
          classSection={data.classSection}
          username={data.username}
        />
      )}
      {data && data.isAdmin == 1 ? (
        <div>
          <div className="flex flex-col  items-center p-10">
            <div className="flex flex-col gap-3 mr-auto">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <h1 className="text-violet-800 text-3xl font-bold">
                  Teacher manager
                </h1>
                <ColorToggleButton>
                  <div
                    className={`border-2 border-gray-200 p-3 rounded-2xl 
                    rounded-tr-none rounded-br-none ${
                      toggler === "new" ? "bg-violet-800 text-white" : ""
                    }`}
                    onClick={() => {
                      settoggler("new");
                    }}
                  >
                    Add new
                  </div>
                  <div
                    className={`border-2 border-gray-200 p-3 rounded-2xl 
                    rounded-tl-none rounded-bl-none ${
                      toggler === "existing" ? "bg-violet-800 text-white" : ""
                    }`}
                    onClick={() => {
                      settoggler("existing");
                    }}
                  >
                    Existing
                  </div>
                </ColorToggleButton>
              </div>
              {toggler && toggler === "new" && (
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Teacher Name:</span>
                    <input
                      type="text"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="eg: johndoe"
                      value={teachername}
                      onChange={(e) => {
                        setteachername(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Username:</span>
                    <input
                      type="text"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="eg: johndoe"
                      value={username}
                      onChange={(e) => {
                        setusername(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Password:</span>
                    <input
                      type="password"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => {
                        setpassword(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Role:</span>
                    <select
                      className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800"
                      value={teacheroption}
                      onChange={(e) => {
                        setteacheroption(e.target.value);
                      }}
                    >
                      <option>ClassTeacher</option>
                      <option>Teacher</option>
                    </select>
                  </div>
                  {teacheroption === "ClassTeacher" && (
                    <div className="flex gap-3 items-center">
                      <span className="text-xl">Class Teacher of:</span>
                      <input
                        type="text"
                        className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                        placeholder="eg: 10A"
                        value={classteacher}
                        onChange={(e) => {
                          setclassteacher(e.target.value);
                        }}
                      />
                    </div>
                  )}
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Classes Handled:</span>
                    <input
                      type="text"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="eg: 10A,12B,12A csv"
                      value={classhandled}
                      onChange={(e) => {
                        setclasshandled(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Admin:</span>
                    <select
                      className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800"
                      value={isAdmin}
                      onChange={(e) => {
                        setisAdmin(e.target.value);
                      }}
                    >
                      <option>NO</option>
                      <option>YES</option>
                    </select>
                  </div>
                  <div>
                    <button
                      className="p-3 bg-violet-800 
              text-white rounded-3xl hover:bg-violet-200 hover:text-violet-800 flex items-center gap-2"
                      onClick={handleCreate}
                    >
                      <IoIosCreate />
                      Create
                    </button>
                  </div>
                </div>
              )}
              {toggler && toggler === "existing" && (
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Username:</span>
                    <input
                      type="text"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="eg: johndoe"
                      value={username}
                      onChange={(e) => {
                        setusername(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Role:</span>
                    <select
                      className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800"
                      value={teacheroption}
                      onChange={(e) => {
                        setteacheroption(e.target.value);
                      }}
                    >
                      <option>ClassTeacher</option>
                      <option>Teacher</option>
                    </select>
                  </div>
                  {teacheroption === "ClassTeacher" && (
                    <div className="flex gap-3 items-center">
                      <span className="text-xl">Class Teacher of:</span>
                      <input
                        type="text"
                        className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                        placeholder="eg: 10A"
                        value={classteacher}
                        onChange={(e) => {
                          setclassteacher(e.target.value);
                        }}
                      />
                    </div>
                  )}
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Classes Handled:</span>
                    <input
                      type="text"
                      className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                      placeholder="eg: 10A,12B,12A csv"
                      value={classhandled}
                      onChange={(e) => {
                        setclasshandled(e.target.value);
                      }}
                    />
                  </div>
                  <div className="flex gap-3 items-center">
                    <span className="text-xl">Admin:</span>
                    <select
                      className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800"
                      value={isAdmin}
                      onChange={(e) => {
                        setisAdmin(e.target.value);
                      }}
                    >
                      <option>NO</option>
                      <option>YES</option>
                    </select>
                  </div>
                  <div>
                    <button
                      className="p-3 bg-violet-800 
              text-white rounded-3xl hover:bg-violet-200 hover:text-violet-800 flex items-center gap-2"
                      onClick={handleEdit}
                    >
                      <IoIosCreate />
                      Edit
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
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
};

export default TeacherManage;
