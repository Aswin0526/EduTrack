import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaDownload } from "react-icons/fa6";
import { FaCloudUploadAlt } from "react-icons/fa";
import { RiContactsBookUploadFill } from "react-icons/ri";
import { MdOutlineUpload } from "react-icons/md";

function UploadMarks({ CLASS, SECTION }) {
  const [exam, setExam] = useState("");
  const [numSubjects, setNumSubjects] = useState(0);
  const [subjects, setSubjects] = useState([]);
  const [subjectInputs, setSubjectInputs] = useState([]);
  const [totalMarks, setTotalMarks] = useState(0);
  const [passMarks, setPassMarks] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [email, setEmail] = useState("");
  const [Download, setDownload] = useState();

  useEffect(() => {
    // Fetch the email when the component mounts
    const fetchEmail = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/get-email`
        );
        setEmail(response.data.email);
      } catch (error) {
        console.error("Error fetching email:", error);
      }
    };

    fetchEmail();
  }, []);

  const handleSubjectsInput = () => {
    if (numSubjects > 0) {
      setSubjectInputs(Array.from({ length: numSubjects }, () => ""));
    } else {
      alert("Please enter a valid number of subjects.");
    }
  };

  const handleSubjectChange = (index, value) => {
    const updatedSubjects = [...subjectInputs];
    updatedSubjects[index] = value;
    setSubjectInputs(updatedSubjects);
  };

  const handleUploadMarks = async () => {
    if (!exam.trim()) {
      alert("Please select an exam.");
      return;
    }

    if (totalMarks <= 0) {
      alert("Please enter a valid total marks.");
      return;
    }

    if (passMarks > totalMarks) {
      alert("Please enter a valid Pass marks");
      return;
    }

    if (subjectInputs.some((subject) => subject.trim() === "")) {
      alert("Please fill in all subject names.");
      return;
    }
    setSubjects(subjectInputs);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/get-students`,
        {
          className: CLASS,
          section: SECTION,
        }
      );
      if (response.data) {
        const studentData = response.data.map((student) => ({
          id: student.id,
          rollno: student.rollno,
          name: student.name,
          fathermno: student.fathermno,
          email: student.email,
          marks: subjectInputs.map(() => 0), // Initialize marks for each subject
        }));
        setTableData(studentData);
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
      alert("Failed to fetch student data. Please check the backend server.");
    }
  };
  console.log(tableData);
  const handleRowChange = (index, field, value, subjectIndex) => {
    const updatedData = [...tableData];
    if (field === "marks") {
      const numericValue = Math.max(
        0,
        Math.min(parseFloat(value) || 0, totalMarks)
      ); // Clamp value between 0 and totalMarks
      updatedData[index].marks[subjectIndex] = numericValue;
    } else {
      updatedData[index][field] = value;
    }
    setTableData(updatedData);
  };

  const calculateObtainedMarks = (marks) => {
    return marks.reduce((total, mark) => total + mark, 0);
  };

  const handleSubmit = async () => {
    let preparedData = {
      CLASS: CLASS,
      section: SECTION,
      exam: exam,
      subjects: subjectInputs,
    };

    preparedData = {
      ...preparedData,
      students: tableData.map((row) => ({
        id: row.id,
        rollno: row.rollno,
        name: row.name,
        fathermno: row.fathermno,
        email: row.email,
        totalMarks: totalMarks * subjects.length,
        passMarks: passMarks,
        obtainedMarks: calculateObtainedMarks(row.marks),
        individualMarks: row.marks,
      })),
    };

    console.log(preparedData);

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/upload-marks`, {
        preparedData,
      });
      alert("Marks successfully uploaded!");
      setDownload(true);
    } catch (error) {
      console.error("Error uploading marks:", error);
      alert("Failed to upload marks. Please try again.");
    }
  };
  const handleDownload = async () => {
    if (CLASS && SECTION && exam) {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/export`,
          {
            params: {
              Class: CLASS,
              Section: SECTION,
              test: exam,
            },
            responseType: "blob", // Ensure the response is treated as a file for download
          }
        );

        // Create a blob from the response and trigger the download
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute(
          "download",
          `Exam_${exam}_${CLASS}_${SECTION}_Data.xlsx`
        ); // Modify the filename as needed
        document.body.appendChild(link);
        link.click();
        link.remove();

        alert("Data is being downloaded. Please wait.");
      } catch (err) {
        console.error("Error Downloading data:(", err);
        alert("Failed to Download marks data. Please try again.");
      }
    }
  };
  return (
    <div className="UploadMarks p-6 bg-gray-100 rounded shadow-md">
      <h1 className="text-xl font-bold text-purple-700 mb-4">
        Class: {CLASS} | Section: {SECTION}
      </h1>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1">
          <label className="block text-lg font-semibold mb-2" htmlFor="exam">
            Select Exam:
          </label>
          <select
            id="exam"
            className="w-full border border-gray-300 rounded-md px-4 py-2"
            value={exam}
            onChange={(e) => setExam(e.target.value)}
          >
            <option value="">-- Choose Exam --</option>
            <option value="midterm1">Midterm 1</option>
            <option value="midterm2">Midterm 2</option>
            <option value="midterm3">Midterm 3</option>
          </select>
        </div>

        <div className="flex-1">
          <label
            className="block text-lg font-semibold mb-2"
            htmlFor="numSubjects"
          >
            Number of Subjects:
          </label>
          <input
            type="number"
            id="numSubjects"
            className="w-full border border-gray-300 rounded-md px-4 py-2"
            value={numSubjects}
            onChange={(e) => setNumSubjects(parseInt(e.target.value, 10) || 0)}
          />
        </div>

        <div className="flex-1">
          <label
            className="block text-lg font-semibold mb-2"
            htmlFor="totalMarks"
          >
            Total Marks per Subject:
          </label>
          <input
            type="number"
            id="totalMarks"
            className="w-full border border-gray-300 rounded-md px-4 py-2"
            value={totalMarks}
            onChange={(e) => setTotalMarks(parseInt(e.target.value, 10) || 0)}
          />
        </div>

        <div className="flex-1">
          <label
            className="block text-lg font-semibold mb-2"
            htmlFor="passMarks"
          >
            Pass Marks per Subject:
          </label>
          <input
            type="number"
            id="passMarks"
            className="w-full border border-gray-300 rounded-md px-4 py-2"
            value={passMarks}
            onChange={(e) => setPassMarks(parseInt(e.target.value, 10) || 0)}
          />
        </div>

        <button
          className="rounded-xl mt-7 p-3 bg-violet-800 text-white hover:bg-violet-200 
            hover:text-violet-800 flex justify-center align-middle items-center gap-1"
          onClick={handleSubjectsInput}
        >
          <MdOutlineUpload />
          Submit
        </button>
      </div>

      {subjectInputs.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-semibold mb-2">Enter Subject Names:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjectInputs.map((subject, index) => (
              <input
                key={index}
                type="text"
                className="w-full border border-gray-300 rounded-md px-4 py-2"
                placeholder={`Subject ${index + 1}`}
                value={subject}
                onChange={(e) => handleSubjectChange(index, e.target.value)}
              />
            ))}
          </div>
          <button
            className="rounded-xl p-3 m-3 bg-violet-800 text-white hover:bg-violet-200 
            hover:text-violet-800 flex justify-center align-middle items-center gap-1"
            onClick={handleUploadMarks}
          >
            <RiContactsBookUploadFill />
            Upload Marks
          </button>
        </div>
      )}

      {subjects.length > 0 && tableData.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-bold text-gray-700 mb-2">
            Table: exam_{exam}_{CLASS}
            {SECTION}
          </h3>
          <div className="overflow-x-auto">
            <table className="table-auto border-collapse border border-gray-400 w-full text-left">
              <thead>
                <tr>
                  {/* <th className="border border-gray-300 px-4 py-2">
                    Exam Name
                  </th> */}
                  {/* <th className="border border-gray-300 px-4 py-2">Class</th>
                  <th className="border border-gray-300 px-4 py-2">Section</th> */}
                  <th className="border border-gray-300 px-4 py-2">Roll No</th>
                  <th className="border border-gray-300 px-4 py-2">Name</th>
                  {/* <th className="border border-gray-300 px-4 py-2">
                    Father's Mobile
                  </th>
                  <th className="border border-gray-300 px-4 py-2">Email</th> */}
                  <th className="border border-gray-300 px-4 py-2">
                    Total Marks
                  </th>
                  <th className="border border-gray-300 px-4 py-2">
                    Obtained Marks
                  </th>
                  {subjects.map((subject, index) => (
                    <th
                      key={index}
                      className="border border-gray-300 px-4 py-2"
                    >
                      {subject}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {/* <td className="border border-gray-300 px-4 py-2">
                      {row.examName}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {row.className}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {row.section}
                    </td> */}
                    <td className="border border-gray-300 px-4 py-2">
                      {row.rollno}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {row.name}
                    </td>
                    {/* <td className="border border-gray-300 px-4 py-2">
                      {row.fathermno}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {row.email}
                    </td> */}
                    <td className="border border-gray-300 px-4 py-2">
                      {totalMarks * subjects.length}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {calculateObtainedMarks(row.marks)}
                    </td>
                    {row.marks.map((mark, subjectIndex) => (
                      <td
                        key={subjectIndex}
                        className="border border-gray-300 px-4 py-2"
                      >
                        <input
                          type="number"
                          className="w-full border border-gray-300 rounded-md px-2 py-1"
                          value={mark}
                          onChange={(e) =>
                            handleRowChange(
                              rowIndex,
                              "marks",
                              e.target.value,
                              subjectIndex
                            )
                          }
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex  align-middle items-left p-3 gap-3">
            <button
              className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
            hover:text-violet-800 flex justify-center align-middle items-center gap-1"
              onClick={handleSubmit}
            >
              <FaCloudUploadAlt />
              Submit Data
            </button>
            {Download && (
              <button
                className="rounded-xl p-3 bg-violet-800 text-white hover:bg-violet-200 
            hover:text-violet-800 flex justify-center align-middle items-center gap-1"
                onClick={handleDownload}
              >
                <FaDownload />
                Download Excel
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadMarks;
