import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import axios from "axios";

function Pportal() {
  const location = useLocation();
  const { student_name, username, roll_no, student_class, section } =
    location.state || {};

  const [overExams, setOverExams] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedExam, setSelectedExam] = useState("");
  const [resultData, setResultData] = useState([]);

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
      student_name,
      username,
      roll_no,
      student_class,
      section,
      exam,
    };

    try {
      const response = await axios.post(
        "http://localhost:4060/view-results",
        requestData
      );
      console.log(response);
      const result = response.data.results;
      setResultData(result);
      console.log(resultData);
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  const closePopup = () => {
    setShowPopup(false);
    setSelectedExam("");
    setResultData([]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Uheader />
      <div className="container mx-auto py-10 px-6">
        {/* Student Information Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Student Details
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p>
              <strong className="text-gray-700">Username:</strong> {username}
            </p>
            <p>
              <strong className="text-gray-700">Student Name:</strong>{" "}
              {student_name}
            </p>
            <p>
              <strong className="text-gray-700">Roll Number:</strong> {roll_no}
            </p>
            <p>
              <strong className="text-gray-700">Class:</strong> {student_class}
            </p>
            <p>
              <strong className="text-gray-700">Section:</strong> {section}
            </p>
          </div>
        </div>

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
          <div className="bg-white w-11/12 md:w-9/12 lg:w-3/4 h-5/6 rounded-lg overflow-hidden shadow-lg">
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
            <div className="p-6 overflow-y-auto h-full">
              {resultData.length > 0 ? (
                <div>
                  {resultData.map((result, index) => (
                    <div key={index} className="mb-4">
                      <p className="text-gray-700">
                        <strong>Roll No:</strong> {result.ROLLNO}
                      </p>
                      <p className="text-gray-700">
                        <strong>Name:</strong> {result.STUDENTNAME}
                      </p>
                      <p className="text-gray-700">
                        <strong>Father's Name:</strong> {result.FATHERNAME}
                      </p>
                      <p className="text-gray-700">
                        <strong>Mother's Name:</strong> {result.MOTHERNAME}
                      </p>
                      <p className="text-gray-700">
                        <strong>Email:</strong> {result.EMAIL}
                      </p>
                      <p className="text-gray-700">
                        <strong>Science:</strong> {result.SCIENCE}
                      </p>
                      <p className="text-gray-700">
                        <strong>Maths:</strong> {result.MATHS}
                      </p>
                      <p className="text-gray-700">
                        <strong>L1:</strong> {result.L1}
                      </p>
                      <p className="text-gray-700">
                        <strong>L2:</strong> {result.L2}
                      </p>
                      <p className="text-gray-700">
                        <strong>Social Studies:</strong> {result.SOCIALSTUDIES}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-700">No result data available.</p>
              )}
            </div>
          </div>
        </div>
      )}

      <Ufooter />
    </div>
  );
}

export default Pportal;
