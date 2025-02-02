import React, { useState, useEffect } from "react";
import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import axios from "axios";
import Layout from "../Components/Layout";

function Pportal() {
  const [overExams, setOverExams] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedExam, setSelectedExam] = useState("");
  const [resultData, setResultData] = useState([]);
  const [data, setdata] = useState();
  const [indGraphs, setIndGraphs] = useState("");
  // new logic for fetching students initial data
  console.log(data);
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/pdata", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const temp_data = await response.json();
      setdata(temp_data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        // Ensure data.student_name and data.section exist
        if (!data?.classname || !data?.section) {
          console.error("Missing student_name or section");
          return;
        }

        const class_section = {
          student_class: data.classname,
          student_section: data.section,
        };
        console.log(class_section);

        const response = await axios.post(
          "http://localhost:4060/exams",
          class_section
        );

        setOverExams(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching the exams:", error);
      }
    };

    fetchExams();
  }, [data]);

  const handleViewResults = async (exam) => {
    setSelectedExam(exam);
    setShowPopup(true);

    const requestData = {
      username: data.username,
      section: data.section,
      exam: exam,
    };

    try {
      const response = await axios.post(
        "http://localhost:4060/view-results",
        requestData
      );
      setResultData(rearrangeData(response.data.results));
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedExam("");
    setResultData([]);
  };

  const renderMark = (mark, passMark) => {
    return mark >= passMark ? (
      <span className="text-green-500">{mark}</span>
    ) : (
      <span className="text-red-500">{mark}</span>
    );
  };

  const rearrangeData = (data) => {
    const fixedKeys = [
      "id",
      "rollno",
      "name",
      "Rank",
      "totalMarks",
      "obtainedMarks",
    ];

    // Separate fixed keys and subjects
    const fixedData = {};
    const subjectData = {};

    // Split the data into fixed keys and subjects
    for (const [key, value] of Object.entries(data)) {
      if (fixedKeys.includes(key)) {
        fixedData[key] = value;
      } else {
        subjectData[key] = value;
      }
    }

    // Rearrange the fixed data to the specified order
    const orderedData = {};
    fixedKeys.forEach((key) => {
      if (fixedData[key] !== undefined) {
        orderedData[key] = fixedData[key];
      }
    });

    // Merge fixed keys and subjects
    return { ...orderedData, ...subjectData };
  };

  useEffect(() => {
    const fetchIndAnalytics = async () => {
      try {
        console.log("Entered fetchIndAnalytics");

        if (!data.rollno || !selectedExam) {
          throw new Error("Missing required data");
        }

        const response = await axios.post(
          "http://localhost:4060/getIndAnalytics",
          {
            studentRollNo: data.rollno,
            studentTest: `exam_${selectedExam}_${data.classname}${data.section}`,
          }
        );

        if (!response.data || !Array.isArray(response.data.graphs)) {
          throw new Error("Invalid response format");
        }

        setIndGraphs(response.data.graphs);
      } catch (error) {
        console.error("Error in fetchIndAnalytics:", error);
        alert("Server failed to fetch analytics");
        setIndGraphs([]);
      }
    };
    if (showPopup) {
      fetchIndAnalytics();
    }
  }, [showPopup]);

  // fetchIndAnalytics();

  return (
    <>
      {data && (
        <Layout username={data.student_name}>
          <div className=" bg-gray-100 h-full">
            <div className="container mx-auto py-10 px-6">
              {/* Student Information Section */}
              {data && (
                <div className="bg-white shadow-md rounded-lg p-6 mb-8">
                  <h1 className="text-2xl font-bold text-gray-800 mb-4">
                    Student Details
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <p>
                      <strong className="text-gray-700">Username:</strong>{" "}
                      {data.username}
                    </p>
                    <p>
                      <strong className="text-gray-700">Student Name:</strong>{" "}
                      {data.name}
                    </p>
                    <p>
                      <strong className="text-gray-700">Id:</strong> {data.id}
                    </p>
                    <p>
                      <strong className="text-gray-700">Roll Number:</strong>{" "}
                      {data.rollno}
                    </p>
                    <p>
                      <strong className="text-gray-700">Class:</strong>{" "}
                      {data.classname}
                    </p>
                    <p>
                      <strong className="text-gray-700">Section:</strong>{" "}
                      {data.section}
                    </p>
                    <p>
                      <strong className="text-gray-700">Father Name:</strong>{" "}
                      {data.fathername}
                    </p>
                    <p>
                      <strong className="text-gray-700">Mother Name:</strong>{" "}
                      {data.mothername}
                    </p>
                  </div>
                </div>
              )}

              {/* Exams Section */}
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  View Results
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {overExams.length > 0 ? (
                    overExams.map((exam, index) => (
                      <div
                        key={index}
                        className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition-shadow duration-300"
                      >
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                          {exam}
                        </h3>
                        <button
                          onClick={() => handleViewResults(exam)}
                          className="mt-4 bg-violet-800 text-white font-medium py-2 px-4 rounded-md hover:bg-violet-100
                           hover:text-violet-800"
                        >
                          View Results
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      No results available at the moment.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Popup Modal */}
            {showPopup && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white w-11/12 md:w-9/12 lg:w-3/4 max-h-[80vh]   rounded-lg shadow-lg">
                  {/* Header with Close Button */}
                  <div className="flex justify-between items-center p-4 bg-violet-800 text-white">
                    <h2 className="text-xl font-semibold">
                      Exam Results: {selectedExam}
                    </h2>
                    <button
                      onClick={closePopup}
                      className="text-lg font-bold hover:text-red-300 transition"
                    >
                      &times;
                    </button>
                  </div>

                  {/* Results Section */}
                  <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {resultData &&
                    typeof resultData === "object" &&
                    Object.keys(resultData).length > 0 ? (
                      <div>
                        <table className="min-w-full table-auto">
                          <thead>
                            <tr className="bg-gray-200">
                              <th className="px-4 py-2 text-left">Field</th>
                              <th className="px-4 py-2 text-left">Details</th>
                            </tr>
                          </thead>
                          <tbody>
                            {Object.entries(resultData).map(
                              ([key, value], index) => {
                                return (
                                  <>
                                    {key !== "email" && key !== "fathermno" && (
                                      <tr key={index}>
                                        <td className="px-4 py-2 font-semibold text-gray-700 capitalize">
                                          {key.replace(/([A-Z])/g, " $1")}:
                                        </td>
                                        <td className="px-4 py-2">{value}</td>
                                      </tr>
                                    )}
                                  </>
                                );
                              }
                            )}
                          </tbody>
                        </table>
                        <div className="graphs grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-3 p-3 py-10">
                          {indGraphs.length > 0 ? (
                            indGraphs.map((graph, index) => (
                              <div
                                key={index}
                                className="mt-6 rounded-xl h-[40vh] flex items-center justify-center"
                              >
                                <img
                                  src={`data:image/png;base64,${graph}`} // Assuming graphs are base64-encoded images
                                  alt={`Graph ${index + 1}`}
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            ))
                          ) : (
                            <div className="mt-6 border-2 border-gray-300 rounded-xl h-[40vh] flex items-center justify-center col-span-full">
                              <p className="text-gray-500">
                                No graphs to display
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-700">No result data available.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </Layout>
      )}
    </>
  );
}

export default Pportal;
