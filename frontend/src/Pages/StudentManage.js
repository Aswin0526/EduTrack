import React, { useState, useEffect } from "react";
import Layout from "../Components/Layout";
import axios from "axios";
import "./StudentManage.css";

const StudentManage = () => {
  const [data, setdata] = useState();
  const [StudentsData, setStudentsData] = useState();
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
    const fetchstudentsData = async () => {
      try {
        const response = await axios.post(
          "http://localhost:5000/studentsData",
          { classSection: data.classSection }
        );

        const temp_data = response.data;
        setStudentsData(temp_data);
        console.log(temp_data);
        if (temp_data.columns.length === 0) {
          window.location.reload();
        }
      } catch (err) {
        alert(`Error while fetching: ${err.message}`);
      }
    };
    if (data) {
      fetchstudentsData();
    }
  }, [data]);
  const handleCellChange = (event, { index, ind }) => {
    const newValue = event.target.value;
    const updatedData = [...StudentsData.data];

    // Update the specific cell
    const key = Object.keys(updatedData[index])[ind];
    updatedData[index][key] = newValue;

    setStudentsData((prevData) => ({
      ...prevData,
      data: updatedData, // assuming "data" is the key you want to update in the state
    }));

    console.log("Updated Data:", updatedData);
  };
  const handleAdd = () => {
    const newRow = {
      rollno: StudentsData.data.length + 1, // You can generate this dynamically if needed
      name: "",
      email: "",
      fathername: "",
      mothername: "",
      fathermno: "",
      mothermno: "",
    };
    const updatedData = [...StudentsData.data, newRow];
    setStudentsData((prevData) => ({
      ...prevData,
      data: updatedData, // assuming "data" is the key you want to update in the state
    }));
  };
  const handleSubmit = async () => {
    try {
      // Sending data back with a POST request
      const response = await axios.post(
        "http://localhost:5000/updateStudentsData",
        {
          classSection: data.classSection,
          data: StudentsData.data, // Send the received data in the same format
        }
      );

      if (response.status === 200) {
        alert("Data posted successfully");
      }
    } catch (err) {
      alert(`Error posting data: ${err}`);
    }
  };
  const handleReset = async (index) => {
    const currrowindex = index + 1;
    try {
      const response = await axios.post(
        `http://localhost:5000/resetStudentPassword/`,
        {
          rollno: currrowindex,
          classSection: data.classSection,
        }
      );
      if (response.status === 200) {
        const temp_data = response.data;
        console.log(temp_data);
        alert(
          `Password changed successfully for roll no: ${currrowindex} password: ${temp_data.newPassword}`
        );
      }
    } catch (err) {
      alert(`Error while resetting password: ${err}`);
    }
  };
  return (
    <>
      <Layout>
        <div className="flex flex-col  items-center p-7 lg:p-10">
          <div className="flex flex-col w-full gap-3 mr-auto">
            <div className="flex  items-center gap-3">
              <div className="">
                <h1 className="text-violet-800 text-3xl font-bold mr-auto">
                  Student Manager
                </h1>

                {data && (
                  <div className="flex w-full">
                    Class Teacher of:
                    <span className="text-violet-800 font-semibold px-2">
                      {data.classSection}
                    </span>
                  </div>
                )}
              </div>
              {data && (
                <button
                  className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
                 ml-auto hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                  onClick={() => handleAdd()}
                >
                  Add Student
                </button>
              )}
            </div>
            <div className="w-full border-2 border-gray-200 p-3  h-[60vh] overflow-y-auto">
              <div className="overflow-x-auto">
                {StudentsData && (
                  <table className="min-w-full border-collapse border border-gray-200 bg-white shadow-md rounded-lg">
                    <thead>
                      {StudentsData.columns.map((item, index) => {
                        if (item !== "username" && item !== "password") {
                          return (
                            <th
                              key={index}
                              className="border border-gray-200 px-6 py-3 
                              text-left text-sm  text-gray-600 font-semibold"
                            >
                              {item}
                            </th>
                          );
                        }
                      })}
                      <th
                        className="border border-gray-200 px-6 py-3 text-left text-sm 
                      text-gray-600 font-semibold"
                      >
                        Password
                      </th>
                    </thead>
                    <tbody>
                      {StudentsData.data.map((item, index) => (
                        <tr className="odd:bg-white even:bg-gray-50">
                          {Object.entries(item).map(([key, value], ind) => {
                            if (
                              key !== "rollno" &&
                              key !== "fathermno" &&
                              key !== "mothermno"
                            ) {
                              return (
                                <td className="border border-gray-200 px-6 py-4 text-sm text-gray-700">
                                  <input
                                    type="text"
                                    className={`p-2 rounded-lg border ${
                                      index % 2 !== 0
                                        ? "bg-gray-50"
                                        : "bg-white"
                                    }`}
                                    defaultValue={value}
                                    onChange={(e) =>
                                      handleCellChange(e, { index, ind })
                                    }
                                  />
                                </td>
                              );
                            } else if (
                              key === "fathermno" ||
                              key === "mothermno"
                            ) {
                              return (
                                <td
                                  className="border border-gray-200 
                                px-6 py-4 text-sm text-gray-700 "
                                >
                                  <input
                                    type="number"
                                    className={`p-2 border rounded-lg ${
                                      index % 2 !== 0
                                        ? "bg-gray-50"
                                        : "bg-white"
                                    }`}
                                    key={`${index}${ind}`}
                                    onChange={(e) =>
                                      handleCellChange(e, { index, ind })
                                    }
                                    defaultValue={value}
                                    id="mno"
                                  />
                                </td>
                              );
                            } else {
                              return (
                                <td className="border border-gray-200 px-6 py-4 text-sm text-gray-700">
                                  {value}
                                </td>
                              );
                            }
                          })}
                          <td className="border border-gray-200 px-6 py-4 text-sm text-gray-700">
                            <button
                              className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
                             hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                              key={index}
                              onClick={() => handleReset(index)}
                            >
                              Reset Password
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
            <div>
              <button
                className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
                   m-3 mt-5 hover:text-violet-800 flex justify-center align-middle items-center  gap-1"
                onClick={() => handleSubmit()}
              >
                Submit Data
              </button>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default StudentManage;
