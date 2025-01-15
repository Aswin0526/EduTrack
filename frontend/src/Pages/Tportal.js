import Uheader from "../Components/Uheader";
import Ufooter from "../Components/Ufooter";
import React, { useEffect, useState } from "react";
import DropdownComp from "../Components/DropdownComp";
import Layout from "../Components/Layout";

const Tportal = () => {
  const [data, setdata] = useState();
  const [Classdata, setClassdata] = useState();
  const [Dropdowndata, setDropdowndata] = useState();
  const [visible, setvisible] = useState(false);
  const [CurrClass, setCurrClass] = useState();
  const [tests, settests] = useState();
  const [testButtons, settestButtons] = useState();
  const [Curr_test, setCurr_test] = useState();
  const [testData, settestData] = useState(); //access this data for analysis purpose (Note for asheeq)
  const [FrontendTestData, setFrontendTestData] = useState();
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
              Class Assigned: {item}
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
            <button
              className="flex justify-center align-middle items-center
         p-3 text-md font-medium rounded-md bg-violet-800 text-white hover:border-2 
         hover:border-blue-200 hover:bg-blue-100 hover:text-violet-800"
              onClick={() => {
                setCurr_test(item.TABLE_NAME);
              }}
            >
              {item.TABLE_NAME}
            </button>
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
      console.log(temp_data);
    };
    if (Curr_test) {
      fetchtestData();
    } else settestData();
  }, [Curr_test]);
  useEffect(() => {
    //sample for retrieving and displaying table data
    if (Array.isArray(testData)) {
      const handleTestData = () => {
        const frontendTest = testData.map((item, index) => {
          return (
            <tr className="flex gap-8">
              <td>{item.SNO}</td>
              <td>{item.ROLLNO}</td>
              <td>{item.STUDENTNAME}</td>
              <td>{item.FATHERNAME}</td>
              <td>{item.MOTHERNAME}</td>
              <td>{item.FATHERMNO}</td>
              <td>{item.EMAIL}</td>
              <td>{item.SCIENCE}</td>
              <td>{item.MATHS}</td>
              <td>{item.L1}</td>
              <td>{item.L2}</td>
              <td>{item.SOCIALSTUDIES}</td>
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
  return (
    <>
      <Layout>
        <div className="body flex flex-col w-full align-middle p-5 lg:p-10 md:gap-4 lg:gap-6">
          <div className="title  flex">
            {data && (
              <div className="flex flex-col w-full align-middle mr-auto  gap-2">
                <h1 className="text-violet-800 text-2xl lg:text-4xl font-bold">
                  Hi {data.ct_name},
                </h1>
                <div className="p-2">
                  <div
                    className="border-2 border-gray-200 rounded-xl p-3 shadow-[0_3px_10px_rgb(0,0,0,0.2)]
                   inline-block md:min-w-[280px]"
                  >
                    <div className="text-md md:text-lg lg:text-xl flex gap-3">
                      Your ID number:
                      <span className="ml-auto font-semibold"> {data.id}</span>
                    </div>
                    <div className="text-md md:text-lg lg:text-xl flex gap-3">
                      Your Username:
                      <span className="ml-auto font-semibold">
                        {" "}
                        {data.username}
                      </span>
                    </div>
                    <div className="text-md md:text-lg lg:text-xl flex gap-3">
                      Your Role: :
                      <span className="ml-auto font-semibold">
                        {" "}
                        {data.role}
                      </span>
                    </div>
                    {data && data.classSection !== null && (
                      <div className="text-md md:text-lg lg:text-xl flex gap-3">
                        Class Teacher of:
                        <span className="ml-auto font-semibold">
                          {" "}
                          {data.classSection}
                        </span>
                      </div>
                    )}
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
                value="Class Handled"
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
            <div className="flex flex-col lg:flex-row w-full  gap-3 pl-3 pr-3">
              {testButtons}
            </div>
          )}

          <div
            className={`space w-full flex align-middle justify-center 
          items-center h-[60vh]  rounded-md m-3 ${
            FrontendTestData ? "border-2 border-gray-300" : "bg-gray-300"
          }`}
          >
            {FrontendTestData ? (
              <table className="max-w-full">
                <thead>
                  <tr className="flex gap-2">
                    <td>SNO</td>
                    <td>ROLLNO</td>
                    <td>STUDENTNAME</td>
                    <td>FATHERNAME</td>
                    <td>MOTHERNAME</td>
                    <td>FATHERMNO</td>
                    <td>EMAIL</td>
                    <td>SCIENCE</td>
                    <td>MATHS</td>
                    <td>L1</td>
                    <td>L2</td>
                    <td>SOCIALSTUDIES</td>
                  </tr>
                </thead>
                <tbody>{FrontendTestData}</tbody>
              </table>
            ) : (
              "No test selected :("
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Tportal;
