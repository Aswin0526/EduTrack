import React, { useState, useEffect } from "react";
import Layout from "../Components/Layout";
import axios from "axios";
import "./StudentManage.css";
import { FaTrash } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { GrClear } from "react-icons/gr";
import { IoMdAddCircle } from "react-icons/io";

const StudentManage = () => {
  const [data, setdata] = useState();
  const [StudentsData, setStudentsData] = useState();
  const [disabled_passwords, setdisabled_passwords] = useState([]);
  const [CurrRow, setCurrRow] = useState();
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const temp_data = await response.json();
      setdata(temp_data);
    };
    fetchData();
  }, []);
  const fetchstudentsData = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/studentsData`,
        {
          classSection: data.classSection,
        }
      );

      const temp_data = response.data;
      setStudentsData(temp_data);

      if (temp_data.columns.length === 0) {
        window.location.reload();
      }
    } catch (err) {
      alert(`Error while fetching: ${err.message}`);
    }
  };
  useEffect(() => {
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
  };
  const validateStudentData = (students) => {
    let errors = [];

    students.forEach((student, index) => {
      const { name, email, fathername, mothername, fathermno, mothermno, DOB } =
        student;

      // Validate name (should not be empty or null)
      if (!name || name.trim() === "") {
        errors.push(`Student at  roll_no ${index + 1} has an invalid name.`);
      }
      if (!DOB || DOB.trim() === "") {
        errors.push(`Student at  roll_no ${index + 1} has an invalid date.`);
      }
      if (!fathername || fathername.trim() === "") {
        errors.push(
          `Student at  roll_no ${index + 1} has an invalid fathername.`
        );
      }
      if (!mothername || mothername.trim() === "") {
        errors.push(
          `Student at  roll_no ${index + 1} has an invalid mothername.`
        );
      }
      // Validate email (should be a valid email)
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!email || !emailPattern.test(email)) {
        errors.push(`Student at roll_no ${index + 1} has an invalid email.`);
      }

      // Validate father's mobile number (should be 10 digits)
      if (!fathermno || fathermno.length !== 10 || isNaN(fathermno)) {
        errors.push(
          `Student at roll_no ${
            index + 1
          } has an invalid father's mobile number.`
        );
      }

      // Validate mother's mobile number (should be 10 digits)
      if (!mothermno || mothermno.length !== 10 || isNaN(mothermno)) {
        errors.push(
          `Student at roll_no ${
            index + 1
          } has an invalid mother's mobile number.`
        );
      }
    });

    // If there are errors, alert them and return false
    if (errors.length > 0) {
      alert(errors.join("\n")); // Display all errors at once
      return false; // Prevent further execution of the function
    }

    return true; // Validation passed, continue execution
  };
  console.log(disabled_passwords);
  const handleAdd = () => {
    const last_roll =
      StudentsData.data.length > 0
        ? StudentsData.data[StudentsData.data.length - 1].rollno
        : 0;
    const newRow = {
      rollno: last_roll + 1, // You can generate this dynamically if needed
      name: "",
      email: "",
      fathername: "",
      mothername: "",
      fathermno: "",
      mothermno: "",
      DOB: "",
    };
    setdisabled_passwords([...disabled_passwords, last_roll]);
    const updatedData = [...StudentsData.data, newRow];
    setStudentsData((prevData) => ({
      ...prevData,
      data: updatedData, // assuming "data" is the key you want to update in the state
    }));
  };
  const handleSubmit = async () => {
    const validationResult = validateStudentData(StudentsData.data);
    if (!validationResult) {
      return; // Stop execution if validation fails
    }
    try {
      // Sending data back with a POST request
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/updateStudentsData`,
        {
          classSection: data.classSection,
          data: StudentsData.data, // Send the received data in the same format
        }
      );

      if (response.status === 200) {
        alert("Data posted successfully");
        setdisabled_passwords([]);
        setCurrRow();
        if (data) {
          fetchstudentsData();
        }
      }
    } catch (err) {
      alert(`Error posting data: ${err}`);
    }
  };
  const handleReset = async (index) => {
    const currrowindex = index;

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/resetStudentPassword/`,
        {
          rollno: currrowindex + 1,
          id: StudentsData.data[currrowindex].id,
          classSection: data.classSection,
        }
      );
      if (response.status === 200) {
        const temp_data = response.data;

        alert(
          `Password changed successfully for id: ${StudentsData.data[currrowindex].id} password: ${temp_data.newPassword}`
        );
        setdisabled_passwords([]);
        fetchstudentsData();
      }
    } catch (err) {
      alert(`Error while resetting password: ${err}`);
      console.log(`${currrowindex} ${StudentsData.data[currrowindex].id}`);
    }
  };

  const handleInsertAbove = () => {
    const updatedData = StudentsData.data;

    // Split the array into two parts
    const first_part = updatedData.slice(0, CurrRow);
    const second_part = updatedData.slice(CurrRow);

    // Create the new row to insert
    const newRow = {
      rollno: CurrRow + 1,
      name: "",
      email: "",
      fathername: "",
      mothername: "",
      fathermno: "",
      mothermno: "",
      DOB: "",
    };
    setdisabled_passwords((prevState) => {
      // Add CurrRow to the previous state
      const updatedList = [...prevState, CurrRow];

      // Increment all items except the last one
      return updatedList.map((item, index) => {
        if (index !== updatedList.length - 1 && CurrRow <= item) {
          return item + 1; // Increment all items except the last one
        } else {
          return item; // Keep the last item unchanged
        }
      });
    });

    // Combine the parts with the new row inserted
    const newData = [...first_part, newRow, ...second_part].map(
      (item, index) => ({
        ...item,
        rollno: index + 1, // Adjust roll numbers sequentially
      })
    );

    // Update the state with the new data
    setStudentsData((prevData) => ({
      ...prevData,
      data: newData,
    }));

    // Optionally reset the current row selection
    setCurrRow();
  };

  const handleInsertBelow = () => {
    const updatedData = StudentsData.data;

    // Split the array into two parts
    const first_part = updatedData.slice(0, CurrRow + 1); // Include the current row
    const second_part = updatedData.slice(CurrRow + 1); // Start after the current row

    // Create the new row to insert
    const newRow = {
      rollno: CurrRow + 2, // Roll number should reflect its new position
      name: "",
      email: "",
      fathername: "",
      mothername: "",
      fathermno: "",
      mothermno: "",
      DOB: "",
    };
    setdisabled_passwords((prevState) => {
      // Add CurrRow to the previous state
      const updatedList = [...prevState, CurrRow + 1];

      // Increment all items except the last one
      return updatedList.map((item, index) => {
        if (index !== updatedList.length - 1 && CurrRow + 1 <= item) {
          return item + 1; // Increment all items except the last one
        } else {
          return item; // Keep the last item unchanged
        }
      });
    });
    // Combine the parts with the new row inserted
    const newData = [...first_part, newRow, ...second_part].map(
      (item, index) => ({
        ...item,
        rollno: index + 1, // Adjust roll numbers sequentially
      })
    );

    // Update the state with the new data
    setStudentsData((prevData) => ({
      ...prevData,
      data: newData,
    }));

    // Optionally reset the current row selection
    setCurrRow();
  };

  const handleDelete = (index) => {
    const updatedData = StudentsData.data.filter((_, i) => i !== index);

    // Update the roll numbers to ensure they remain sequential
    const newData = updatedData.map((item, idx) => ({
      ...item,
      rollno: idx + 1, // Recalculate roll numbers
    }));
    let temp_disabled_passwords = disabled_passwords.filter(
      (rowindex) => rowindex !== index
    );

    // Use `map()` to decrement values >= index
    temp_disabled_passwords = temp_disabled_passwords.map((rowindex) =>
      rowindex >= index ? rowindex - 1 : rowindex
    );

    setdisabled_passwords(temp_disabled_passwords);
    console.log(temp_disabled_passwords);

    // Update the state
    setStudentsData((prevData) => ({
      ...prevData,
      data: newData,
    }));
  };

  const dateFormat = (date) => {
    if (!date) return "";
    const localDate = new Date(date); // Create a date object
    localDate.setMinutes(
      localDate.getMinutes() - localDate.getTimezoneOffset()
    ); // Adjust to UTC+0
    return localDate.toISOString().split("T")[0]; // Return date portion only
  };

  return (
    <>
      <Layout>
        <div className="flex flex-col  items-center p-7 lg:p-10">
          <div className="flex flex-col w-full gap-3 mr-auto">
            <div className="flex flex-wrap  items-center gap-3">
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
                  <IoMdAddCircle />
                  Add Student
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                className={`rounded-xl p-3 flex justify-center items-center gap-1 ${
                  CurrRow || CurrRow === 0
                    ? "bg-violet-800 text-white hover:bg-violet-200 hover:text-violet-800"
                    : "bg-gray-400 text-gray-600 cursor-not-allowed"
                }`}
                onClick={() => {
                  handleInsertAbove();
                }}
                disabled={CurrRow === undefined}
              >
                <FaAngleUp />
                Insert Above
              </button>
              <button
                className={`rounded-xl p-3 flex justify-center items-center gap-1 ${
                  CurrRow || CurrRow === 0
                    ? "bg-violet-800 text-white hover:bg-violet-200 hover:text-violet-800"
                    : "bg-gray-400 text-gray-600 cursor-not-allowed"
                }`}
                onClick={() => {
                  handleInsertBelow();
                }}
                disabled={CurrRow === undefined}
              >
                <FaAngleDown />
                Insert Below
              </button>
              <button
                className={`rounded-xl p-3 flex justify-center items-center gap-1 ${
                  CurrRow || CurrRow === 0
                    ? "bg-violet-800 text-white hover:bg-violet-200 hover:text-violet-800"
                    : "bg-gray-400 text-gray-600 cursor-not-allowed"
                }`}
                onClick={() => {
                  setCurrRow();
                }}
                disabled={CurrRow === undefined}
              >
                <GrClear />
                Clear Selection
              </button>
            </div>
            <div className="w-full border-2 border-gray-200 p-3  h-[60vh] overflow-y-auto">
              <div className="overflow-x-auto">
                {StudentsData && (
                  <table className="min-w-full border-collapse border border-gray-200 bg-white shadow-md rounded-lg">
                    <thead>
                      {StudentsData.columns.map((item, index) => {
                        if (
                          item !== "username" &&
                          item !== "password" &&
                          item !== "id"
                        ) {
                          return (
                            <th
                              key={index}
                              className="border border-gray-200 px-6 py-3 
                              text-left text-sm  text-gray-600 font-semibold capitalize"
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
                      <th
                        className="border border-gray-200 px-6 py-3 text-left text-sm 
                      text-gray-600 font-semibold"
                      >
                        Delete
                      </th>
                    </thead>
                    <tbody>
                      {StudentsData.data.map((item, index) => (
                        <tr
                          className={`${
                            CurrRow === index
                              ? "bg-violet-50"
                              : "odd:bg-white even:bg-gray-50"
                          }`}
                          onClick={() => {
                            setCurrRow(index);
                          }}
                        >
                          {Object.entries(item).map(([key, value], ind) => {
                            if (
                              [
                                "name",
                                "email",
                                "fathername",
                                "mothername",
                              ].includes(key)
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
                                    value={value} // Use `value` instead of `defaultValue`
                                    onChange={
                                      (e) =>
                                        handleCellChange(e, { index, ind, key }) // Pass `key` to identify the property
                                    }
                                  />
                                </td>
                              );
                            } else if (
                              ["fathermno", "mothermno"].includes(key)
                            ) {
                              return (
                                <td
                                  className="border border-gray-200 
              px-6 py-4 text-sm text-gray-700"
                                >
                                  <input
                                    type="number"
                                    className={`p-2 border rounded-lg ${
                                      index % 2 !== 0
                                        ? "bg-gray-50"
                                        : "bg-white"
                                    }`}
                                    value={value} // Use `value` instead of `defaultValue`
                                    onChange={
                                      (e) =>
                                        handleCellChange(e, { index, ind, key }) // Pass `key` to identify the property
                                    }
                                    id="mno"
                                  />
                                </td>
                              );
                            } else if (["id", "password"].includes(key)) {
                              return;
                            } else if (["DOB"].includes(key)) {
                              return (
                                <td
                                  className="border border-gray-200 
              px-6 py-4 text-sm text-gray-700"
                                >
                                  <input
                                    type="date"
                                    className={`p-2 border rounded-lg ${
                                      index % 2 !== 0
                                        ? "bg-gray-50"
                                        : "bg-white"
                                    }`}
                                    value={dateFormat(value)} // Use `value` instead of `defaultValue`
                                    onChange={
                                      (e) =>
                                        handleCellChange(e, { index, ind, key }) // Pass `key` to identify the property
                                    }
                                    id="mno"
                                  />
                                </td>
                              );
                            } else {
                              return (
                                <td className="border  px-6 py-4 text-sm ">
                                  <input
                                    type="number"
                                    disabled={true}
                                    className={`p-2 border rounded-lg ${
                                      index % 2 !== 0
                                        ? "bg-gray-50"
                                        : "bg-white"
                                    }  ${
                                      disabled_passwords.includes(index)
                                        ? "border-violet-800 text-violet-800"
                                        : "border-gray-200 text-gray-700"
                                    }`}
                                    value={value} // Use `value` instead of `defaultValue`
                                    id="mno"
                                  />
                                </td>
                              );
                            }
                          })}

                          <td className="border border-gray-200 px-6 py-4 text-sm text-gray-700">
                            <button
                              className={`rounded-xl p-3   flex justify-center align-middle items-center gap-1
                             ${
                               disabled_passwords.includes(index)
                                 ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                                 : "bg-violet-800 text-white hover:bg-violet-200 hover:text-violet-800"
                             }`}
                              key={index}
                              onClick={() => handleReset(index)}
                              disabled={disabled_passwords.includes(index)}
                            >
                              Reset Password
                            </button>
                          </td>
                          <td className="border border-gray-200 px-6 py-4 text-sm text-gray-700">
                            <button
                              className="rounded-xl p-3 bg-red-500 text-white hover:bg-red-200 
                             hover:text-red-800 flex justify-center align-middle items-center gap-1"
                              key={index}
                              onClick={() => handleDelete(index)}
                            >
                              <FaTrash />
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
