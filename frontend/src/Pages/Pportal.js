import React, { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom";
import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import axios from "axios";
import Layout from "../Components/Layout";

function Pportal() {
  // const location = useLocation();
  let student_name;
  let username;
  let roll_no;
  let student_class;
  let section;

  const [overExams, setOverExams] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedExam, setSelectedExam] = useState("");
  const [resultData, setResultData] = useState([]);
  const [data, setdata] = useState();
  // new logic for fetching students initial data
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
  console.log(data);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await axios.get("http://localhost:4060/exams");
        setOverExams(response.data);
      } catch (error) {
        console.error("Error fetching the exams:", error);
      }
    };
    fetchExams();
  }, []);

  const handleViewResults = async (exam) => {
    setSelectedExam(exam);
    setShowPopup(true);

    const requestData = {
      student_name: data.student_name,
      username: data.username,
      roll_no: data.roll_no,
      student_class: data.student_class,
      section: data.section,
      exam: exam,
    };

    try {
      const response = await axios.post(
        "http://localhost:4060/view-results",
        requestData
      );
      setResultData(response.data.results);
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
                      {data.student_name}
                    </p>
                    <p>
                      <strong className="text-gray-700">Roll Number:</strong>{" "}
                      {data.roll_no}
                    </p>
                    <p>
                      <strong className="text-gray-700">Class:</strong>{" "}
                      {data.student_class}
                    </p>
                    <p>
                      <strong className="text-gray-700">Section:</strong>{" "}
                      {data.section}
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
                          className="mt-4 bg-blue-500 text-white font-medium py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300"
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
                <div className="bg-white w-11/12 md:w-9/12 lg:w-3/4 max-h-[80vh] overflow-y-auto rounded-lg shadow-lg">
                  {/* Header with Close Button */}
                  <div className="flex justify-between items-center p-4 bg-blue-500 text-white">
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
                  <div className="p-6">
                    {resultData.length > 0 ? (
                      <table className="min-w-full table-auto">
                        <thead>
                          <tr className="bg-gray-200">
                            <th className="px-4 py-2 text-left">Field</th>
                            <th className="px-4 py-2 text-left">Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {resultData.map((result, index) => (
                            <>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Roll No:
                                </td>
                                <td className="px-4 py-2">{result.ROLLNO}</td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Name:
                                </td>
                                <td className="px-4 py-2">
                                  {result.STUDENTNAME}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Father's Name:
                                </td>
                                <td className="px-4 py-2">
                                  {result.FATHERNAME}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Mother's Name:
                                </td>
                                <td className="px-4 py-2">
                                  {result.MOTHERNAME}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Email:
                                </td>
                                <td className="px-4 py-2">{result.EMAIL}</td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Science:
                                </td>
                                <td className="px-4 py-2">
                                  {renderMark(result.SCIENCE, result.PASSMARK)}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Maths:
                                </td>
                                <td className="px-4 py-2">
                                  {renderMark(result.MATHS, result.PASSMARK)}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  L1:
                                </td>
                                <td className="px-4 py-2">
                                  {renderMark(result.L1, result.PASSMARK)}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  L2:
                                </td>
                                <td className="px-4 py-2">
                                  {renderMark(result.L2, result.PASSMARK)}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Social Studies:
                                </td>
                                <td className="px-4 py-2">
                                  {renderMark(
                                    result.SOCIALSTUDIES,
                                    result.PASSMARK
                                  )}
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Attendance (%):
                                </td>
                                <td className="px-4 py-2">
                                  {result.ATTENDANCE}%
                                </td>
                              </tr>
                              <tr key={index}>
                                <td className="px-4 py-2 font-semibold text-gray-700">
                                  Obtained Mark:
                                </td>
                                <td className="px-4 py-2">
                                  <div className="overflow-x-auto max-w-full">
                                    {renderMark(
                                      result.OBTAINEDMARK,
                                      5 * result.PASSMARK
                                    )}
                                    /{result.TOTALMARK}
                                  </div>
                                </td>
                              </tr>
                            </>
                          ))}
                        </tbody>
                      </table>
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
