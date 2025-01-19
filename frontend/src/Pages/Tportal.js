import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState, useRef } from "react";
import DropdownComp from "../Components/DropdownComp";
import Layout from "../Components/Layout";
import Popup from "../Components/Popup";
import { BsWhatsapp } from "react-icons/bs";
import { FaCloudUploadAlt } from "react-icons/fa";

const Tportal = () => {
  const [data, setdata] = useState();
  const [Classdata, setClassdata] = useState();
  const [Dropdowndata, setDropdowndata] = useState();
  const [visible, setvisible] = useState(false);
  const [visiblePopup, setvisiblePopup] = useState(false);
  const [visiblePopup1, setvisiblePopup1] = useState(false);
  const [CurrClass, setCurrClass] = useState();
  const [tests, settests] = useState();
  const [testButtons, settestButtons] = useState();
  const [Curr_test, setCurr_test] = useState();
  const [testData, settestData] = useState();
  const [FrontendTestData, setFrontendTestData] = useState();

  useEffect(() => {
    if (
      data &&
      Classdata &&
      Dropdowndata &&
      CurrClass &&
      tests &&
      testButtons &&
      Curr_test &&
      testData &&
      FrontendTestData
    ) {
      console.log(data);
      console.log(Classdata);
      console.log(Dropdowndata);
      console.log(CurrClass);
      console.log(tests);
      console.log(testButtons);
      console.log(Curr_test);
      console.log(testData);
      console.log(FrontendTestData);
    }
  }, []);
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
    const fetchClassData = async () => {
      const response = await fetch("http://localhost:5000/teacher_classes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: data.username,
        }),
      });

      const temp_data = await response.json();
      try {
        if (
          temp_data[0].classesHandled &&
          temp_data[0].classesHandled !== null
        ) {
          setClassdata(temp_data[0].classesHandled.split(","));
        }
      } catch (err) {}
    };
    if (data) {
      fetchClassData();
    }
  }, [data]);
  useEffect(() => {
    const handleDropdownData = () => {
      if (Classdata) {
        const temp_DropdownData = Classdata.map((item, index) => {
          return (
            <div
              id={item}
              className="w-full p-2 pl-4 pr-4 hover:bg-violet-400 hover:text-white hover:cursor-pointer"
              onClick={() => {
                setvisible(false);
                setCurrClass(item);
              }}
            >
              className Assigned: {item}
            </div>
          );
        });
        setDropdowndata(temp_DropdownData);
      }
    };
    handleDropdownData();
  }, [Classdata]);
  useEffect(() => {
    const retrivetable = async () => {
      if (data && data.role === "Principal") {
        const response = await fetch("http://localhost:5000/AlltablesName", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const temp_data = await response.json();
        settests(temp_data);
      }
    };
    retrivetable();
  }, [data]);
  useEffect(() => {
    const handleClassTestname = async () => {
      try {
        let response;
        if (data && data.role !== "Principal") {
          response = await fetch("http://localhost:5000/tablesName", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              Classdetail: CurrClass,
            }),
          });
          const temp_data = await response.json();
          settests(temp_data);
        }
      } catch (err) {
        console.error({ error: err.message });
      }
    };
    if (CurrClass) {
      handleClassTestname();
    }
  }, [CurrClass]);
  useEffect(() => {
    if (Array.isArray(tests)) {
      const handletest = () => {
        const temp_testButtons = tests.map((item, index) => {
          return (
            <div
              className="p-4 rounded-xl flex flex-col items-center gap-3 border-2 border-gray-100 w-full md:w-[300px]
          shadow-[5px_5px_0px_0px_rgba(109,40,217)]"
            >
              <h1 className="text-xl font-semibold capitalize">
                {item.TABLE_NAME}
              </h1>
              <button
                className="flex justify-center align-middle items-center
         px-3 py-2 text-md font-medium rounded-md bg-violet-800 text-white 
          hover:bg-violet-100 hover:text-violet-800"
                onClick={() => {
                  setCurr_test(item.TABLE_NAME);
                  setvisiblePopup(true);
                }}
              >
                View Results
              </button>
            </div>
          );
        });
        settestButtons(temp_testButtons);
      };
      handletest();
    } else {
      settestButtons();
      setCurr_test();
    }
  }, [tests]);
  useEffect(() => {
    const fetchtestData = async () => {
      const response = await fetch("http://localhost:5000/tableAnalysis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          testdetail: Curr_test,
        }),
      });
      const temp_data = await response.json();
      settestData(temp_data);
    };
    if (Curr_test) {
      fetchtestData();
      console.log(testData);
    } else settestData();
  }, [Curr_test]);
  useEffect(() => {
    if (Array.isArray(testData)) {
      const handleTestData = () => {
        const frontendTest = testData.map((item, index) => {
          return (
            <tr className="flex gap-8">
              {Object.entries(item).map(([key, item], index) => {
                return <td id={key}>{item}</td>;
              })}
            </tr>
          );
        });
        setFrontendTestData(frontendTest);
      };
      handleTestData();
    } else {
      setFrontendTestData();
    }
  }, [testData]);

  const rollno = useRef();

  const handleIndPer = async (e) => {
    e.preventDefault();

    const rollnoValue = rollno.current.value;
    console.log(rollnoValue, Curr_test);

    if (!rollnoValue || !Curr_test) {
      alert("Please provide all required inputs!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:4060/getStudentPerformance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            rollno: rollnoValue,
            Curr_test,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error:", errorData);
        alert(errorData.error || "An error occurred");
        return;
      }

      // Convert the response to an image blob
      const blob = await response.blob();
      const imageURL = URL.createObjectURL(blob);

      // Create an image element and set its source to the URL
      const img = document.createElement("img");
      img.src = imageURL;
      img.alt = "Performance Chart";
      img.className = "performance-chart"; // Add className for styling (optional)

      // Append the image to a container (e.g., a div)
      const imgContainer = document.getElementById("image-container");
      imgContainer.innerHTML = ""; // Clear previous images
      imgContainer.appendChild(img); // Append new image
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("Failed to fetch the performance data.");
    }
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
                      {/* <form
                        action=""
                        className="flex flex-col w-full max-w-sm"
                        onSubmit={handleIndPer}
                      > */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                        <input
                          ref={rollno}
                          type="text"
                          name="rollno"
                          id="rollno"
                          placeholder="Roll No."
                          className="p-3 border border-gray-300 rounded-lg shadow-sm 
                            focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                        />
                        <button
                          onClick={() => setvisiblePopup1(true)}
                          className=" bg-violet-800 text-white p-3 rounded-lg shadow hover:bg-violet-100 
                        hover:text-violet-800"
                        >
                          View Performance
                        </button>
                      </div>
                      {/* </form> */}
                    </div>
                    <div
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
              title={"Induvidual Performance"}
            >
              <div className="w-full bg-gray-50 border border-gray-100 rounded-xl m-2 flex flex-col p-3">
                <div className="w-full overflow-x-auto border border-gray-100">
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
                          Roll No.
                        </td>
                        <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                          Fill here
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                          Name:
                        </td>
                        <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                          Fill here
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  className="graphs grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2
                    gap-3 p-3 py-10"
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
                </div>
                <div
                  className="w-full   border border-gray-100 flex flex-col items-center 
                justify-center gap-3"
                >
                  <div className="w-full md:w-[500px] overflow-x-auto">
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
                            Roll No.
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Fill here
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Name:
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Fill here
                          </td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Marks:
                          </td>
                          <td className="px-4 py-2 border border-gray-300 text-sm text-gray-700">
                            Fill here
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="w-full md:w-[700px] p-3 border border-gray-100 flex flex-col gap-3">
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Name"
                        className="p-3 border border-gray-300 rounded-lg shadow-sm 
                            focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                      />
                      <input
                        type="text"
                        placeholder="Email"
                        className="p-3 border border-gray-300 rounded-lg shadow-sm 
                            focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
                      />
                    </div>
                    <div className="w-full grid grid-cols-1 gap-3">
                      <textarea
                        className="p-3 border border-gray-300 rounded-lg shadow-sm 
                            focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500
                            h-[20vh]"
                        placeholder="Message"
                      />
                      <div className="flex flex-col gap-3 justify-center align-middle items-center">
                        <button
                          className="flex justify-center align-middle items-center
         p-3 px-5 text-md font-medium rounded-md bg-violet-800 gap-1 text-white 
          hover:bg-violet-100 hover:text-violet-800"
                        >
                          <FaCloudUploadAlt />
                          Submit
                        </button>
                        <button
                          className="flex justify-center align-middle items-center
         p-3 px-5 text-md font-medium rounded-md bg-green-400 gap-1 text-white 
          hover:bg-green-100 hover:text-green-400 mr-auto"
                        >
                          <BsWhatsapp />
                          Whatsapp
                        </button>
                      </div>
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
