import React, { useEffect, useRef } from "react";

import { IoIosCreate } from "react-icons/io";
import ColorToggleButton from "../Components/ColorToggleButton";
import not_allowed from "../assets/ERROR_404.png";
import Layout from "../Components/Layout";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { IoSearchCircleSharp } from "react-icons/io5";
import { FaDatabase } from "react-icons/fa6";

const TeacherManage = () => {
  const [toggler, settoggler] = React.useState("new");
  const [teacheroption, setteacheroption] = React.useState("Teacher");
  const [isAdmin, setisAdmin] = React.useState("NO");
  const [teachername, setteachername] = React.useState("");
  const [classteacher, setclassteacher] = React.useState("");
  const [username, setusername] = React.useState("");
  const [password, setpassword] = React.useState("");
  const [classhandled, setclasshandled] = React.useState("");
  const [teachersData, setteachersData] = React.useState();
  const [data, setdata] = React.useState();
  const [showPopup, setShowPopup] = React.useState();
  const idref = useRef();
  const [selectedTeacher, setselectedTeacher] = React.useState();

  useEffect(() => {
    const handletoggler = () => {
      setteacheroption("Teacher");
      setisAdmin("NO");
      setteachername("");
      setclassteacher("");
      setusername("");
      setpassword("");
      setclasshandled("");
      setselectedTeacher();
    };
    handletoggler();
  }, [toggler]);
  function normalizeString(input) {
    return input.toUpperCase().replace(/\s+/g, "").replace(/^,|,$/g, "");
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
        const response = await fetch("http://localhost:5000/newteacher", {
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
        const response = await fetch("http://localhost:5000/updateTeacher", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: selectedTeacher.id,
            roles: teacheroption,
            isAdmin: isAdmin === "NO" ? 0 : 1,
            classhandled: normalizeString(classhandled),
            classteacher:
              classteacher === "" || classteacher === null
                ? null
                : normalizeString(classteacher),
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

  useEffect(() => {
    const handleTeacherFetch = async () => {
      const response = await fetch("http://localhost:5000/teachers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const temp_data = await response.json();
      setteachersData(temp_data);
    };
    if (toggler === "existing") {
      handleTeacherFetch();
    }
  }, [toggler, showPopup]);

  const handleSearch = async () => {
    if (idref.current.value) {
      try {
        const response = await fetch(
          `http://localhost:5000/teacher/${idref.current.value}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const temp_data = await response.json();
        if (!response.ok) {
          alert(`Error: ${temp_data.message}`);
          return;
        }
        setselectedTeacher(temp_data);
      } catch (err) {
        console.log(err.message);
      }
    } else {
      alert("Id cannot be empty");
    }
  };

  useEffect(() => {
    if (selectedTeacher) {
      setteacheroption(selectedTeacher.roles);
      setclassteacher(selectedTeacher.classSection);
      setclasshandled(selectedTeacher.classesHandled);
      setisAdmin(selectedTeacher.isAdmin == 0 ? "NO" : "YES");
    }
  }, [selectedTeacher]);

  return (
    <>
      {data && (
        <Layout
          isAdmin={data.isAdmin}
          classSection={data.classSection}
          username={data.username}
        >
          <div className="w-full">
            {data && data.isAdmin == 1 ? (
              <div>
                <div className="flex flex-col  items-center p-7 lg:p-10">
                  <div className="flex flex-col gap-3 mr-auto">
                    <div className="flex flex-row items-center gap-6">
                      <h1 className="text-violet-800 text-3xl font-bold">
                        Teacher manager
                      </h1>
                      <ColorToggleButton>
                        <div
                          className={`border-2 border-gray-200 p-3 rounded-2xl 
                    rounded-tr-none rounded-br-none hover:bg-gray-100 hover:text-black ${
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
                    rounded-tl-none rounded-bl-none hover:bg-gray-100 hover:text-black ${
                      toggler === "existing" ? "bg-violet-800 text-white" : ""
                    }`}
                          onClick={() => {
                            settoggler("existing");
                          }}
                        >
                          Existing
                        </div>
                      </ColorToggleButton>
                      {toggler === "existing" && (
                        <button
                          className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
                          hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                          onClick={() => setShowPopup(true)}
                        >
                          <FaDatabase />
                          Open database
                        </button>
                      )}
                    </div>
                    {toggler && toggler === "new" && (
                      <div className="p-5 flex flex-col gap-3">
                        <div className="flex gap-3 items-center">
                          <span className="text-xl">Teacher Name:</span>
                          <input
                            type="text"
                            className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                            className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                            className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                            className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                              className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                            className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                            className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                          <span className="text-xl">ID:</span>
                          <input
                            type="text"
                            className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800"
                            placeholder="eg: 189756"
                            value={username}
                            onChange={(e) => {
                              setusername(e.target.value);
                            }}
                            ref={idref}
                          />
                          <button
                            className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200
                             hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                            onClick={handleSearch}
                          >
                            {" "}
                            <IoSearchCircleSharp className="text-2xl" />
                            Search Database
                          </button>
                        </div>
                        {selectedTeacher && (
                          <>
                            <div className="flex  items-center">
                              <span className="text-xl">Teacher Name:</span>
                              <span className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto text-xl">
                                {selectedTeacher.ct_name}
                              </span>
                            </div>
                            <div className="flex  items-center">
                              <span className="text-xl">UserName:</span>
                              <span className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto text-xl">
                                {selectedTeacher.username}
                              </span>
                            </div>
                            <div className="flex  items-center">
                              <span className="text-xl">Role:</span>
                              <select
                                className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                                <span className="text-xl">
                                  Class Teacher of:
                                </span>
                                <input
                                  type="text"
                                  className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                                className="rounded-2xl p-3 border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                                className="p-3 rounded-3xl border-2 border-gray-200 focus:outline-violet-800 ml-auto"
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
                          </>
                        )}
                        {showPopup && (
                          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white w-11/12 md:w-9/12 lg:w-3/4 max-h-[80vh]  rounded-xl shadow-lg">
                              {/* Header with Close Button */}
                              <div className="flex justify-between items-center p-4 rounded-tl-xl rounded-tr-xl bg-violet-800 text-white">
                                <h2 className="text-xl font-semibold">
                                  Teacher Data
                                </h2>
                                <button
                                  onClick={() => {
                                    setShowPopup(false);
                                  }}
                                  className="text-lg font-bold hover:text-red-300 transition"
                                >
                                  &times;
                                </button>
                              </div>

                              {/* Results Section */}
                              <div className="p-6 max-h-[70vh] overflow-y-auto">
                                <div className="flex justify-center align-middle items-center">
                                  <TableContainer
                                    component={Paper}
                                    className="border-2 border-gray-200"
                                    sx={{
                                      width: "100%",
                                      maxWidth: "900px",
                                    }}
                                  >
                                    <Table aria-label="simple table">
                                      <TableHead>
                                        <TableRow>
                                          <TableCell
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            ID
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            Username
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            TeacherName
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            Role
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            ClassSection
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            ClassesHandled
                                          </TableCell>
                                          <TableCell
                                            align="left"
                                            sx={{
                                              fontWeight: 800,
                                              fontSize: 16,
                                            }}
                                          >
                                            isAdmin
                                          </TableCell>
                                        </TableRow>
                                      </TableHead>
                                      <TableBody className="">
                                        {teachersData &&
                                          teachersData.map((item, index) => {
                                            return (
                                              <TableRow
                                                sx={{
                                                  "&:last-child td, &:last-child th":
                                                    {
                                                      border: 0,
                                                    },
                                                }}
                                              >
                                                <TableCell>{item.id}</TableCell>
                                                <TableCell>
                                                  {item.username}
                                                </TableCell>
                                                <TableCell>
                                                  {item.ct_name}
                                                </TableCell>
                                                <TableCell>
                                                  {item.roles}
                                                </TableCell>
                                                <TableCell>
                                                  {item.classSection === "" ||
                                                  item.classSection === null
                                                    ? "N/A"
                                                    : item.classSection}
                                                </TableCell>
                                                <TableCell>
                                                  {item.classesHandled === "" ||
                                                  item.classesHandled === null
                                                    ? "N/A"
                                                    : item.classesHandled}
                                                </TableCell>
                                                <TableCell>
                                                  {item.isAdmin === 0
                                                    ? "NO"
                                                    : "YES"}
                                                </TableCell>
                                              </TableRow>
                                            );
                                          })}
                                      </TableBody>
                                    </Table>
                                  </TableContainer>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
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
          </div>
        </Layout>
      )}
    </>
  );
};

export default TeacherManage;
