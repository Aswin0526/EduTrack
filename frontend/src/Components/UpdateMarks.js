import React, { useEffect, useState } from "react";
import Layout from "../Components/Layout";
import not_allowed from "../assets/ERROR_404.png";
import { ImSpinner8 } from "react-icons/im";
import axios from "axios";

function UpdateMarks() {
  // ... (keep all the state variables and logic the same as in your second code version)

  const [data, setData] = useState(null);
  const [Class, setClass] = useState(null);
  const [Section, setSection] = useState(null);
  const [exam, setExam] = useState("");
  const [students, setStudents] = useState([]);
  const [subjectFields, setSubjectFields] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const tempData = await response.json();
      if (tempData.classSection) {
        setClass(parseInt(tempData.classSection.match(/^\d+/)[0], 10));
        setSection(tempData.classSection.match(/[A-Za-z]$/)[0]);
      }
      setData(tempData);
    };
    fetchData();
  }, []);

  const handleExamChange = async (e) => {
    const selectedExam = e.target.value;
    setExam(selectedExam);
    if (selectedExam) {
      setIsLoading(true);
      try {
        const requestData = {
          exam: `exam_${selectedExam}_${Class}${Section || ""}`,
        };

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/getExamData`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(requestData),
          }
        );
        const data = await response.json();

        // Extract subject fields from the first student
        if (data.length > 0) {
          const subjectKeys = Object.keys(data[0]).filter(
            (key) =>
              ![
                "rollno",
                "name",
                "fathermno",
                "email",
                "totalMarks",
                "passMarks",
                "obtainedMarks",
                "id",
              ].includes(key)
          );
          setSubjectFields(subjectKeys);
        }

        setStudents(data);
      } catch (error) {
        console.error("Error fetching exam data:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleChange = (index, field, value) => {
    const updatedStudents = [...students];
    updatedStudents[index][field] = Number(value);

    const totalMarks = subjectFields.reduce((sum, subject) => {
      return sum + (Number(updatedStudents[index][subject]) || 0);
    }, 0);

    updatedStudents[index]["obtainedMarks"] = totalMarks;
    setStudents(updatedStudents);
  };

  const handleSubmit = async () => {
    if (!exam) {
      alert("Please select an exam before submitting.");
      return;
    }

    const requestData = {
      exam: `exam_${exam}_${Class}${Section}`,
      students,
    };

    console.log(students);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/updateExamData`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestData),
        }
      );

      if (response.ok) {
        alert("Data updated successfully!");
      } else {
        alert("Failed to update data.");
      }
    } catch (error) {
      console.error("Error updating exam data:", error);
      alert("An error occurred while updating data.");
    }
  };

  const LoadingSpinner = () => (
    <div className="w-6 h-6 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
  );

  return (
    <Layout
      isAdmin={data?.isAdmin}
      classSection={data?.classSection}
      username={data?.username}
    >
      <div className="cportal min-h-screen bg-violet-50 p-8">
        {data?.classSection ? (
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-violet-800 mb-8">
              Update Marks - Class {Class}
              {Section}
            </h1>

            <div className="mb-8">
              <select
                onChange={handleExamChange}
                value={exam}
                className="w-64 px-4 py-2 rounded-lg border-2 border-violet-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 text-violet-700 bg-white"
              >
                <option value="">Select Exam</option>
                <option value="midterm1">Midterm 1</option>
                <option value="midterm2">Midterm 2</option>
                <option value="midterm3">Midterm 3</option>
              </select>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <ImSpinner8 className="animate-spin text-4xl text-violet-600" />
              </div>
            ) : students.length > 0 ? (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-violet-600 text-white">
                      <tr>
                        <th className="px-6 py-4 text-left font-semibold">
                          Roll No
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Name
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Total
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Pass
                        </th>
                        <th className="px-6 py-4 text-left font-semibold">
                          Obtained
                        </th>
                        {subjectFields.map((subject) => (
                          <th
                            key={subject}
                            className="px-6 py-4 text-left font-semibold"
                          >
                            {subject}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-violet-100">
                      {students.map((student, index) => (
                        <tr key={student.rollno} className="hover:bg-violet-50">
                          <td className="px-6 py-4 text-violet-900 font-medium">
                            {student.rollno}
                          </td>
                          <td className="px-6 py-4 text-violet-800">
                            {student.name}
                          </td>

                          {["totalMarks", "passMarks"].map((field) => (
                            <td key={field} className="px-6 py-4">
                              <input
                                type="number"
                                value={student[field]}
                                onChange={(e) =>
                                  handleChange(index, field, e.target.value)
                                }
                                className="w-20 px-3 py-1 rounded border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 text-violet-700"
                              />
                            </td>
                          ))}

                          <td className="px-6 py-4">
                            <input
                              type="number"
                              value={student.obtainedMarks}
                              disabled
                              className="w-20 px-3 py-1 rounded border border-violet-200 bg-gray-100 text-gray-700 cursor-not-allowed"
                            />
                          </td>

                          {subjectFields.map((field) => (
                            <td key={field} className="px-6 py-4">
                              <input
                                type="number"
                                value={student[field]}
                                onChange={(e) =>
                                  handleChange(index, field, e.target.value)
                                }
                                className="w-20 px-3 py-1 rounded border border-violet-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 text-violet-700"
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-6 bg-violet-50 border-t border-violet-100">
                  <button
                    onClick={handleSubmit}
                    className="bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-violet-600">
                No students found for this exam
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-screen flex flex-col justify-center items-center">
            <img
              src={not_allowed}
              alt="Not Allowed"
              className="w-[600px] h-[600px] scale-50 lg:scale-100"
            />
            <span className="text-lg md:text-xl lg:text-2xl">
              Error 404 Page not found:(
            </span>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default UpdateMarks;
