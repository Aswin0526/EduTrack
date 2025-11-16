import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState, useRef } from "react";
import DropdownComp from "../Components/DropdownComp";
import Layout from "../Components/Layout";
import Popup from "../Components/Popup";
import { BsWhatsapp } from "react-icons/bs";
import { FaCloudUploadAlt } from "react-icons/fa";
import axios from "axios";

const Tportal = () => {
  const [data, setdata] = useState(null);
  const [Classdata, setClassdata] = useState([]);
  const [Dropdowndata, setDropdowndata] = useState(null);
  const [visible, setvisible] = useState(false);
  const [visiblePopup, setvisiblePopup] = useState(false);
  const [visiblePopup1, setvisiblePopup1] = useState(false);
  const [CurrClass, setCurrClass] = useState(null);
  const [tests, settests] = useState([]);
  const [testButtons, settestButtons] = useState(null);
  const [Curr_test, setCurr_test] = useState(null);
  const [testData, settestData] = useState([]);
  const [FrontendTestData, setFrontendTestData] = useState(null);
  const [individualData, setIndividualData] = useState({});
  const [error, setError] = useState(null);
  const [indGraphs, setIndGraphs] = useState("");
  const [indMarks, setIndMarks] = useState();
  const [contactIndNumber, setContactIndNumber] = useState();

  const TEACHER_EMAIL = useRef();
  const TEACHER_MESSAGE = useRef();

  useEffect(() => {
    if (individualData) {
      setContactIndNumber([individualData[4], individualData[5]]);
    }
  }, [individualData]);

  const indFields = [
    "Roll No.",
    "Name",
    "Father Name",
    "Mother Name",
    "Father Mobile Number",
    "Mother Mobile Number",
    "Email",
    "Username",
  ];

  // Fetch teacher data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("No authentication token found");
        }

        const response = await fetch(`${process.env.REACT_APP_API_URL}/tdata`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const temp_data = await response.json();
        setdata(temp_data);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching teacher data:", error);
      }
    };
    fetchData();
  }, []);

  // useEffect(() => {
  //   if (data) {
  //     const TEACHER = data.ct_name;
  //     const ROLE = data.role;
  //     const USERNAME = data.username;
  //     if (ROLE == "ClassTeacher") {
  //       const CLASS = data.classSection;
  //     }
  //   }
  // }, [data]);

  // Fetch class data
  useEffect(() => {
    const fetchClassData = async () => {
      if (!data?.username) return;

      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/teacher_classes`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              username: data.username,
            }),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const temp_data = await response.json();
        if (temp_data?.[0]?.classesHandled) {
          setClassdata(temp_data[0].classesHandled.split(","));
        }
        // } else {
        //   setError("No classes found for this teacher.");
        // }
      } catch (error) {
        setError(error.message);
        console.error("Error fetching class data:", error);
      }
    };

    if (data) {
      fetchClassData();
    }
  }, [data]);

  // Generate dropdown data
  useEffect(() => {
    if (!Classdata?.length) return;

    const temp_DropdownData = Classdata.map((item, index) => (
      <div
        key={`class-${index}`}
        id={item}
        className="w-full p-2 pl-4 pr-4 hover:bg-violet-400 hover:text-white hover:cursor-pointer"
        onClick={() => {
          setvisible(false);
          setCurrClass(item);
        }}
      >
        Class Assigned: {item}
      </div>
    ));
    setDropdowndata(temp_DropdownData);
  }, [Classdata]);

  // Fetch tests data
  useEffect(() => {
    const retriveTable = async () => {
      try {
        if (data?.role === "Principal") {
          const response = await fetch(
            `${process.env.REACT_APP_API_URL}/AlltablesName`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          // if (!response.ok) {
          //   throw new Error(`HTTP error! status: ${response.status}`);
          // }

          const temp_data = await response.json();
          settests(temp_data || []);
        }
      } catch (error) {
        setError(error.message);
        console.error("Error fetching all tables:", error);
      }
    };

    if (data) {
      retriveTable();
    }
  }, [data]);

  // Handle class test names
  useEffect(() => {
    const handleClassTestname = async () => {
      if (!CurrClass || data?.role === "Principal") return;

      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/tablesName`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              Classdetail: CurrClass,
            }),
          }
        );

        // if (!response.ok) {
        //   throw new Error(`HTTP error! status: ${response.status}`);
        // }

        const temp_data = await response.json();
        settests(temp_data || []);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching class test names:", error);
      }
    };

    if (CurrClass) {
      handleClassTestname();
    }
  }, [CurrClass, data?.role]);

  // Generate test buttons
  useEffect(() => {
    if (!Array.isArray(tests) || tests.length === 0) {
      settestButtons([]);
      return;
    }

    const temp_testButtons = tests.map((item, index) => (
      <div
        key={`test-${index}`}
        className="p-4 rounded-xl flex flex-col items-center gap-3 border-2 border-gray-100 w-full md:w-[300px] shadow-[5px_5px_0px_0px_rgba(109,40,217)]"
      >
        <h1 className="text-xl font-semibold capitalize">{item.TABLE_NAME}</h1>
        <button
          className="flex justify-center align-middle items-center px-3 py-2 text-md font-medium rounded-md bg-violet-800 text-white hover:bg-violet-100 hover:text-violet-800"
          onClick={() => {
            setCurr_test(item.TABLE_NAME);
            setvisiblePopup(true);
          }}
        >
          View Results
        </button>
      </div>
    ));
    settestButtons(temp_testButtons);
  }, [tests]);

  // Fetch test data
  useEffect(() => {
    const fetchTestData = async () => {
      if (!Curr_test) return;

      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/tableAnalysis`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              testdetail: Curr_test,
            }),
          }
        );

        // if (!response.ok) {
        //   throw new Error(`HTTP error! status: ${response.status}`);
        // }

        const temp_data = await response.json();
        settestData(temp_data || []);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching test data:", error);
      }
    };

    if (Curr_test) {
      fetchTestData();
    }
  }, [Curr_test]);

  const [Report, setReport] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_B2_API}/eda`,
          {
            Curr_test,
          }
        );
        // console.log(response.data);
        setReport(response.data.graphs);
      } catch (err) {
        console.error("Error fetching reports:", err);
      }
    };

    if (Curr_test) {
      fetchReports();
    }
  }, [Curr_test]);

  const [failedList, setFailedList] = useState([]);

  useEffect(() => {
    const fetchFailedList = async () => {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/sendFailedStudents`,
          {
            tableName: Curr_test,
          }
        );
        console.log(response.data);
        setFailedList(response.data);
      } catch (err) {
        alert("Server failed to retrive failed students list");
      }
    };

    if (Curr_test) {
      fetchFailedList();
    }
  }, [Curr_test]);

  const [top5List, setTop5List] = useState([]);

  useEffect(() => {
    const fetchTop5List = async () => {
      try {
        console.log("hi");
        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/sendTop5List`,
          {
            tableName: Curr_test,
          }
        );
        console.log(response.data);
        setTop5List(response.data);
      } catch (err) {
        alert("Server failed to retrive failed students list");
      }
    };

    if (Curr_test) {
      fetchTop5List();
    }
  }, [Curr_test]);

  // Generate frontend test data
  useEffect(() => {
    if (!Array.isArray(testData) || testData.length === 0) {
      setFrontendTestData([]);
      return;
    }

    const frontendTest = testData.map((item, index) => (
      <tr key={`row-${index}`} className="flex gap-8">
        {Object.entries(item).map(([key, value], cellIndex) => (
          <td key={`cell-${index}-${cellIndex}`} id={key}>
            {value}
          </td>
        ))}
      </tr>
    ));
    setFrontendTestData(frontendTest);
  }, [testData]);

  const rollno = useRef();

  const rearrangeData = (data) => {
    const fixedKeys = ["rollno", "name", "Rank", "totalMarks", "obtainedMarks"];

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

    // console.log({ ...orderedData, ...subjectData });

    // Merge fixed keys and subjects
    return { ...orderedData, ...subjectData };
  };

  const fetchIndMarks = async () => {
    try {
      const rollnoValue = rollno.current.value;
      const response = await axios.post(
        `${process.env.REACT_APP_B2_API}/getIndMarks`,
        {
          studentRollNo: rollnoValue,
          studentTest: Curr_test,
        }
      );

      if (response.status === 200) {
        // Handle the response
        const data = response.data.results;

        // Check if the required fields are present
        if (data.error) {
          alert(data.error);
        } else {
          // Use the data returned from the backend
          setIndMarks(rearrangeData(data)); // Assuming you set data to state like this
          if (indMarks) {
            console.log(indMarks);
          }
        }
      } else {
        // Handle non-200 status codes
        alert("Error fetching data: " + response.status);
      }
    } catch (error) {
      console.error("Error fetching individual marks:", error);
      alert("Server failed to fetch individual marks");
    }
  };

  const fetchIndAnalytics = async () => {
    try {
      console.log("Entered fetchIndAnalytics");

      const rollnoValue = rollno.current.value;
      if (!rollnoValue || !Curr_test) {
        throw new Error("Missing required data");
      }

      const response = await axios.post(
        `${process.env.REACT_APP_B2_API}/getIndAnalytics`,
        {
          studentRollNo: rollnoValue,
          studentTest: Curr_test,
        }
      );

      if (!response.data || !Array.isArray(response.data.graphs)) {
        throw new Error("Invalid response format");
      }

      setIndGraphs(response.data.graphs);
      await fetchIndMarks(); // Wait for this to complete
    } catch (error) {
      console.error("Error in fetchIndAnalytics:", error);
      alert("Server failed to fetch analytics");
      setIndGraphs([]);
    }
  };

  const handleIndPer = async (e) => {
    e.preventDefault();

    const rollnoValue = rollno.current.value;
    if (!rollnoValue || !Curr_test || !CurrClass) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_B2_API}/getStudentData`,
        {
          studentId: rollnoValue,
          studentClass: CurrClass,
        }
      );

      // Wait for state to update
      await setIndividualData(response.data);
      // Only proceed if we have data
      if (response.data) {
        // Check response.data instead of individualData
        await fetchIndAnalytics();
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
      alert(error.response?.data?.message || "Server error occurred");
    }
  };

  if (error) {
    return <div className="text-red-500 p-4">Error: {error}</div>;
  }

  const handleReview = (e) => {
    e.preventDefault();

    if (!TEACHER_EMAIL.current || !TEACHER_MESSAGE.current) {
      console.error("Refs are not assigned correctly.");
      return;
    }

    const teacherEmail = TEACHER_EMAIL.current.value.trim();
    const teacherMessage = TEACHER_MESSAGE.current.value.trim();

    if (!teacherEmail || !teacherMessage) {
      console.error("Email or message cannot be empty.");
      return;
    }

    const TEACHER = data?.ct_name || "Unknown Teacher";
    const SUBJECT = `A Message from your ward's ${
      data?.role || "Unknown Role"
    }`;
    const toEmail = individualData[6];

    // Call backend API to send the email
    fetch(`${process.env.REACT_APP_API_URL}/sendMsgToParent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        teacherEmail: toEmail,
        teacherMessage: teacherMessage,
        subject: SUBJECT,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message) {
          alert("Email sent successfully!");
        } else {
          alert("Failed to send email");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Error sending email");
      });
  };

  return (
    <>
      <Layout>
        <div className="body flex flex-col w-full align-middle p-5 lg:p-10 md:gap-4 lg:gap-6">
          {Curr_test && (
            <Popup
              visible={visiblePopup}
              setvisible={setvisiblePopup}
              title={Curr_test}
            >
              {FrontendTestData ? (
                <div className="px-5 m-3 w-full">
                  <h1>Results - </h1>
                  <div className="w-full max-h-[50vh] border-2   overflow-x-auto overflow-y-auto">
                    <table className="table-auto  border-collapse border border-gray-400 w-full">
                      <thead>
                        <tr className="bg-violet-800 text-white">
                          {testData && testData[0] && (
                            <>
                              {Object.keys(testData[0]).map((key, index) => (
                                <th
                                  key={index}
                                  className="p-2 border border-gray-300 text-center"
                                >
                                  {key}
                                </th>
                              ))}
                            </>
                          )}
                        </tr>
                      </thead>

                      <tbody className="max-h-[20vh]">
                        {testData.map((row, rowIndex) => (
                          <tr
                            key={rowIndex}
                            className={`p-20  ${
                              rowIndex % 2 === 0 ? "bg-gray-100" : "bg-white"
                            }`}
                          >
                            {Object.values(row).map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="p-2 border border-gray-300 text-center"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div
                    className="Individual-performance flex flex-col items-center justify-center p-6 
                  border rounded-lg shadow-md bg-gray-50 m-3"
                  >
                    <div
                      className="p-6 flex flex-col items-center border-2 border-gray-100 bg-white
                    rounded-xl w-full md:w-[500px] shadow-[5px_5px_0px_0px_rgba(109,40,217)]"
                    >
                      <h1 className="font-semibold text-xl text-violet-800">
                        View Induvidual Performance
                      </h1>

                      <div className=" p-3">
                        <form
                          onSubmit={handleIndPer}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1"
                        >
                          <input
                            ref={rollno}
                            type="text"
                            name="rollno"
                            id="rollno"
                            placeholder="Roll No."
                            className="p-3 border border-gray-300 rounded-lg shadow-sm 
                            focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                            required
                          />
                          <button
                            onClick={() => setvisiblePopup1(true)}
                            className=" bg-violet-800 text-white p-3 rounded-lg shadow hover:bg-violet-100 
                        hover:text-violet-800"
                            type="submit"
                          >
                            View Performance
                          </button>
                        </form>
                      </div>
                      {/* </form> */}
                    </div>
                    {/* <div
                      className="graphs grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2
                    gap-3 p-3 py-10 w-full"
                    >
                      <div
                        id="image-container"
                        className="mt-6 border-2 border-gray-300 rounded-xl h-[40vh]"
                      ></div>
                      <div
                        id="image-container"
                        className="mt-6 border-2 border-gray-300 rounded-xl h-[40vh]"
                      ></div>
                      <div
                        id="image-container"
                        className="mt-6 border-2 border-gray-300 rounded-xl h-[40vh]"
                      ></div>
                    </div> */}

                    <div className="graphs grid grid-cols-1 md:grid-cols-2 gap-6 p-4 py-10">
                      {Report.length > 0 ? (
                        Report.map((graph, index) => (
                          <div
                            key={index}
                            className="rounded-xl h-[60vh] flex items-center justify-center shadow-md bg-white"
                          >
                            <img
                              src={`data:image/png;base64,${graph}`} // Assuming graphs are base64-encoded images
                              alt={`Graph ${index + 1}`}
                              className="h-full max-w-full object-contain rounded-lg"
                            />
                          </div>
                        ))
                      ) : (
                        <div className="mt-6 border-2 border-gray-300 rounded-xl h-[40vh] flex items-center justify-center col-span-full">
                          <p className="text-gray-500">No graphs to display</p>
                        </div>
                      )}
                    </div>

                    <div className="p-8">
                      <h1 className="text-3xl font-bold text-center mb-8 text-violet-600">
                        Top 5 Performers
                      </h1>

                      <div className="flex flex-wrap justify-center gap-8">
                        {Object.entries(top5List).map(
                          ([subject, students], index) => (
                            <div
                              key={index}
                              className="w-full lg:w-1/2 bg-white shadow-md rounded-lg overflow-hidden"
                            >
                              <div className="p-4 bg-violet-600 text-white font-semibold text-lg text-center">
                                {subject.toLowerCase() == "obtainedmarks"
                                  ? "OVERALL TOP 5"
                                  : subject.toUpperCase()}
                              </div>
                              <div className="overflow-x-auto overflow-y-auto max-h-80">
                                {students.length > 0 ? (
                                  <table className="w-full text-left border-collapse">
                                    <thead>
                                      <tr>
                                        <th className="border-b p-2 text-violet-600 sticky top-0 bg-gray-50">
                                          Name
                                        </th>
                                        <th className="border-b p-2 text-violet-600 sticky top-0 bg-gray-50">
                                          Roll No
                                        </th>
                                        <th className="border-b p-2 text-violet-600 sticky top-0 bg-gray-50">
                                          {subject === "obtainedmarks"
                                            ? "Total Marks"
                                            : subject.charAt(0).toUpperCase() +
                                              subject.slice(1)}
                                        </th>
                                        <th className="border-b p-2 text-violet-600 sticky top-0 bg-gray-50">
                                          Email
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {students.map((student, i) => (
                                        <tr key={i}>
                                          <td className="border-t p-2">
                                            {student.name}
                                          </td>
                                          <td className="border-t p-2">
                                            {student.rollno}
                                          </td>
                                          <td className="border-t p-2">
                                            {student.marks ||
                                              student.obtainedmarks}
                                          </td>
                                          <td className="border-t p-2">
                                            {student.email}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                ) : (
                                  <p className="text-center text-gray-500 text-lg p-4">
                                    Data Unavailable
                                  </p>
                                )}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="p-8">
                      <h1 className="text-3xl font-bold text-center mb-8 text-violet-600">
                        Failures
                      </h1>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.keys(failedList).map((subject) => (
                          <div
                            key={subject}
                            className="border rounded-lg shadow-lg p-4 bg-white"
                          >
                            <h2 className="text-xl font-semibold mb-2 text-violet-600">
                              {subject}: {failedList[subject].length}
                            </h2>
                            <div className="overflow-x-auto overflow-y-auto max-h-80">
                              <table className="w-full text-left border-collapse">
                                <thead>
                                  <tr>
                                    <th className="border-b p-2 text-violet-600">
                                      Name
                                    </th>
                                    <th className="border-b p-2 text-violet-600">
                                      Roll No
                                    </th>
                                    <th className="border-b p-2 text-violet-600">
                                      Father's No
                                    </th>
                                    <th className="border-b p-2 text-violet-600">
                                      Email
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {failedList[subject].map((student, index) => (
                                    <tr
                                      key={index}
                                      className="hover:bg-gray-100"
                                    >
                                      <td className="border-t p-2">
                                        {student.name}
                                      </td>
                                      <td className="border-t p-2">
                                        {student.rollno}
                                      </td>
                                      <td className="border-t p-2">
                                        {student.fathermno}
                                      </td>
                                      <td className="border-t p-2">
                                        {student.email}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                "No test selected :("
              )}
            </Popup>
          )}
          {Curr_test && (
            <Popup
              visible={visiblePopup1}
              setvisible={setvisiblePopup1}
              title={`Induvidual Performance: ${Curr_test}`}
            >
              <div className="w-full bg-gray-50 border border-gray-100 rounded-xl m-2 flex flex-col p-3">
                <div className="w-full overflow-x-auto border border-gray-100">
                  <table className="w-[500px] border-collapse">
                    <thead>
                      <tr className="bg-violet-800">
                        <th className="px-4 py-2 border-gray-300 text-left text-sm font-medium text-white">
                          Field
                        </th>
                        <th className="px-4 py-2 border-gray-300 text-left text-sm font-medium text-white">
                          Details
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {indFields.map((field, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            {field}
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            {individualData[index]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
                      <p className="text-gray-500">No graphs to display</p>
                    </div>
                  )}
                </div>
                <div
                  className="w-full   border border-gray-100 flex flex-col items-center 
                justify-center gap-3"
                >
                  <div className="w-full md:w-[500px] overflow-x-auto">
                    {indMarks &&
                    typeof indMarks === "object" &&
                    Object.keys(indMarks).length > 0 ? (
                      <table className="min-w-full table-auto">
                        <thead>
                          <tr className="bg-gray-200">
                            <th className="px-4 py-2 text-left">Field</th>
                            <th className="px-4 py-2 text-left">Details</th>
                          </tr>
                        </thead>
                        <tbody>
                          {Object.entries(indMarks).map(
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
                    ) : (
                      <p className="text-gray-700">No result data available.</p>
                    )}
                  </div>

                  <div className="w-full md:w-[700px] p-3 border border-gray-100 flex flex-col gap-3">
                    <form
                      onSubmit={handleReview}
                      className="gap-3 flex flex-col "
                    >
                      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Name"
                          value={data.ct_name}
                          className="p-3 border border-gray-300 rounded-lg shadow-sm 
                    focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                        />
                        <input
                          type="email"
                          ref={TEACHER_EMAIL}
                          required
                          placeholder="Email"
                          className="p-3 border border-gray-300 rounded-lg shadow-sm 
                    focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                        />
                      </div>
                      <div className="w-full grid grid-cols-1 gap-3">
                        <input
                          type="text"
                          value={`A Message from your wards ${data.role}`}
                          required
                          placeholder="Subject"
                          className="p-3 border border-gray-300 rounded-lg shadow-sm 
                    focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                        />
                      </div>
                      <div className="w-full grid grid-cols-1 gap-3">
                        <textarea
                          ref={TEACHER_MESSAGE}
                          required
                          className="p-3 border border-gray-300 rounded-lg shadow-sm 
                    focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
                    h-[20vh]"
                          placeholder="Message"
                        />
                      </div>
                      <div className="flex flex-col gap-3 justify-center align-middle items-center">
                        <button
                          type="submit"
                          className="flex justify-center align-middle items-center
                   p-3 px-5 text-md font-medium rounded-md bg-violet-800 gap-1 text-white 
                   hover:bg-violet-100 hover:text-violet-800"
                        >
                          <FaCloudUploadAlt />
                          Submit
                        </button>
                      </div>
                    </form>

                    {/* <button
                      className="flex justify-center align-middle items-center
               p-3 px-5 text-md font-medium rounded-md bg-green-400 gap-1 text-white 
               hover:bg-green-100 hover:text-green-400 mr-auto"
                    >
                      <BsWhatsapp />
                      Whatsapp
                    </button> */}
                    <div className="flex flex-row gap-4">
                      {/* WhatsApp Buttons */}
                      {contactIndNumber.map((number, index) => (
                        <button
                          key={index}
                          className="flex justify-center items-center p-3 px-5 text-md font-medium rounded-md bg-green-400 gap-1 text-white hover:bg-green-100 hover:text-green-400"
                        >
                          <a
                            href={`https://wa.me/${number}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <BsWhatsapp />
                            WhatsApp
                          </a>
                        </button>
                      ))}

                      {/* Call Buttons */}
                      {contactIndNumber.map((number, index) => (
                        <button
                          key={index}
                          className="flex justify-center items-center p-3 px-5 text-md font-medium rounded-md bg-blue-400 gap-1 text-white hover:bg-blue-100 hover:text-blue-400"
                        >
                          <a href={`tel:${number}`}>Call</a>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          )}
          <div className="title  flex">
            {data && (
              <div className="flex flex-col w-full align-middle mr-auto  gap-2">
                <h1 className="text-violet-800 text-2xl lg:text-4xl font-bold">
                  Hi {data.ct_name},
                </h1>
                <div className="p-2">
                  <div className="overflow-x-auto">
                    <table className="w-[500px] border-collapse">
                      <thead>
                        <tr className="bg-violet-800 ">
                          <th className="px-4 py-2  border-gray-300 text-left text-sm font-medium text-white">
                            Field
                          </th>
                          <th className="px-4 py-2  border-gray-300 text-left text-sm font-medium text-white">
                            Details
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Your ID:
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            {data.id}
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Username:
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            {data.username}
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Role:
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            {data.role}
                          </td>
                        </tr>
                        {data.role === "ClassTeacher" && (
                          <tr className="hover:bg-gray-50">
                            <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                              className Teacher of:
                            </td>
                            <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                              {data.classSection}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
          {data && data.role !== "Principal" && (
            <div className="dropdown text-2xl">
              <DropdownComp
                visible={visible}
                setvisible={setvisible}
                value="className Handled"
              >
                {Dropdowndata}
              </DropdownComp>
            </div>
          )}
          {CurrClass && (
            <div
              className="flex gap-3 pl-3 pr-3 align-middle items-center
        text-xl font-semibold"
            >
              <span>Currently Selected:</span>
              <span className="text-violet-800">{CurrClass}</span>
            </div>
          )}
          {testButtons && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 w-full  gap-3 pl-3 pr-3">
              {testButtons}
            </div>
          )}

          {/* <div
            className={`space w-full flex align-middle justify-center 
            items-center h-[60vh] rounded-md m-3 ${
              FrontendTestData ? "border-2 border-gray-300" : "bg-gray-300"
            }`}
            style={{
              overflowY: "auto",
              overflowX: "auto",
              maxHeight: "80vh",
              width: "100%",
            }}
          ></div> */}
        </div>
      </Layout>
    </>
  );
};

export default Tportal;
