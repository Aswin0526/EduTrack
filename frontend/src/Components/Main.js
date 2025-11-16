import React, { useEffect, useState } from "react";
import "./Main.css";
import excel from "../assets/wee2xl.xlsx";
import * as XLSX from "xlsx";
import axios from "axios";

function Main({ CLASS, SECTION }) {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [isValid, setIsValid] = useState(true);
  const [exam, setExam] = useState("");
  const [inputKey, setInputKey] = useState(0);

  console.log(CLASS, SECTION);

  const expectedHeaders = [
    "SNO",
    "ROLLNO",
    "STUDENTNAME",
    "FATHERNAME",
    "MOTHERNAME",
    "FATHERMNO",
    "MOTHERMNO",
    "EMAIL",
    "SCIENCE",
    "MATHS",
    "L1",
    "L2",
    "SOCIALSTUDIES",
    "PASSMARK",
    "OBTAINEDMARK",
    "TOTALMARK",
    "ATTENDANCE",
  ];

  const validateRow = (row, i) => {
    const errors = [];

    const expectedTypes = [
      { column: "SNO", type: "number" },
      { column: "ROLLNO", type: "number" },
      { column: "STUDENTNAME", type: "string" },
      { column: "FATHERNAME", type: "string" },
      { column: "MOTHERNAME", type: "string" },
      { column: "FATHERMNO", type: "number", length: 10 },
      { column: "MOTHERMNO", type: "number", length: 10 },
      { column: "EMAIL", type: "string" },
      { column: "SCIENCE", type: "number" },
      { column: "MATHS", type: "number" },
      { column: "L1", type: "number" },
      { column: "L2", type: "number" },
      { column: "SOCIALSTUDIES", type: "number" },
      { column: "PASSMARK", type: "number" },
      { column: "OBTAINEDMARK", type: "number" },
      { column: "TOTALMARK", type: "number" },
      { column: "ATTENDANCE", type: "number" },
    ];

    expectedTypes.forEach((field, index) => {
      const value = row[index];

      if (value === undefined || value === null || value === "") {
        errors.push(`Missing value in ${field.column} (column ${index + 1})`);
      } else if (field.type === "number") {
        const numValue = Number(value);
        if (isNaN(numValue)) {
          errors.push(
            `${field.column} should be a valid number in column ${index + 1}`
          );
        } else if (field.length && String(value).length !== field.length) {
          errors.push(
            `${field.column} should be ${field.length} digits long in column ${
              index + 1
            }`
          );
        }
      } else if (field.type === "string" && typeof value !== "string") {
        errors.push(
          `${field.column} should be a valid string in column ${index + 1}`
        );
      }
    });

    if (row.length > expectedTypes.length) {
      errors.push(`row ${i + 1} exceeds the expected column count`);
    }

    return errors;
  };

  const handleFileUpload = () => {
    if (!file) {
      setMessage("Please upload a file.");
      alert("Please upload a file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

        // // Remove empty rows by reassigning rows
        // rows = rows.slice(2);

        console.log(rows);

        if (!rows || rows.length < 3) {
          setMessage(
            "The file must contain headers and at least one data row."
          );
          alert("The file must contain headers and at least one data row.");
          setFile(null);
          setInputKey((prev) => prev + 1);
          return;
        }

        const firstRow = rows[0];
        const normalize = (arr) =>
          arr.map((header) => String(header).trim().toUpperCase());
        const normalizedFirstRow = normalize(firstRow);
        const normalizedExpectedHeaders = normalize(expectedHeaders);

        if (normalizedFirstRow.length !== normalizedExpectedHeaders.length) {
          const errorMessage = `Column count mismatch. Expected ${normalizedExpectedHeaders.length} columns, but got ${normalizedFirstRow.length}.`;
          setMessage(errorMessage);
          alert(errorMessage);
          setIsValid(false);
          setFile(null);
          setInputKey((prev) => prev + 1);
          return;
        }

        let headerErrors = [];
        for (let i = 0; i < normalizedExpectedHeaders.length; i++) {
          if (normalizedFirstRow[i] !== normalizedExpectedHeaders[i]) {
            headerErrors.push(
              `Column ${i + 1}: Expected "${
                normalizedExpectedHeaders[i]
              }", got "${normalizedFirstRow[i]}"`
            );
          }
        }

        if (headerErrors.length > 0) {
          setMessage("Header validation failed");
          alert(`Header errors found:\n${headerErrors.join("\n")}`);
          setIsValid(false);
          setFile(null);
          setInputKey((prev) => prev + 1);
          return;
        }
        const rollNoSet = new Set();
        let dataErrors = [];
        for (let i = 2; i < rows.length; i++) {
          const row = rows[i];
          const rollNo = row[1];

          if (rollNoSet.has(rollNo)) {
            dataErrors.push(`Duplicate ROLLNO found in row ${i + 1}`);
          } else {
            rollNoSet.add(rollNo);
          }

          const rowErrors = validateRow(row, i);

          if (rowErrors.length > 0) {
            dataErrors.push(`Row ${i + 1}:\n${rowErrors.join("\n")}`);
          }
        }

        if (dataErrors.length > 0) {
          setMessage("Data validation failed");
          alert(`Data errors found:\n\n${dataErrors.join("\n\n")}`);
          setIsValid(false);
          setFile(null);
          setInputKey((prev) => prev + 1);
          return;
        }

        setMessage("Excel file is valid!");
        alert(
          "Excel file is valid! Wait for few seconds to complete uploading"
        );
        rows.push([exam, CLASS, SECTION]);
        axios
          .post(`${process.env.REACT_APP_API_URL}/marksheet`, rows)
          .then((response) => {
            console.log(response);
            if (response.status == 200) {
              alert("DATA UPLOADED");
            } else {
              alert("FAILED TO UPLOAD DATA!! TRY AGAIN");
            }
          })
          .catch((err) => alert("FAILED TO UPLOAD DATA!! TRY AGAIN"));
        setIsValid(true);
      } catch (error) {
        setMessage("Error processing file: " + error.message);
        alert("Error processing file: " + error.message);
        setIsValid(false);
        setFile(null);
        setInputKey((prev) => prev + 1);
      }
    };

    reader.onerror = (event) => {
      let errorMessage = "Error reading file: ";
      if (reader.error) {
        switch (reader.error.name) {
          case "NotFoundError":
            errorMessage += "File not found";
            break;
          case "SecurityError":
            errorMessage += "Security restriction prevented reading the file";
            break;
          case "NotReadableError":
            errorMessage += "File is not readable (might be corrupted)";
            break;
          case "EncodingError":
            errorMessage += "File encoding not supported";
            break;
          default:
            errorMessage += reader.error.message || "Unknown error occurred";
        }
      }

      setMessage(errorMessage);
      alert(errorMessage);
      setIsValid(false);
      setFile(null);
      setInputKey((prev) => prev + 1);
    };

    reader.readAsArrayBuffer(file);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && !selectedFile.name.match(/\.(xlsx|xls)$/)) {
      setMessage("Please upload only Excel files (.xlsx or .xls)");
      alert("Please upload only Excel files (.xlsx or .xls)");
      e.target.value = "";
      return;
    }
    setFile(selectedFile);
    setMessage("");
    setIsValid(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleFileUpload();
  };

  return (
    <div className="Main">
      <div className="box">
        <div className="b1">
          <h3>Guidelines</h3>
          <p>
            Welcome! Thank you for taking the time to submit your class grades.
            We value your dedication and want to make this process as smooth as
            possible.
          </p>
          <ul>
            <li>
              Please fill out the form with care, ensuring all details are
              complete and accurate.
            </li>
            <li>
              The upload button in the form is for uploading an Excel sheet with
              your class data.
            </li>
            <li>
              You can download a sample Excel template from the provided link to
              guide you. ({" "}
              <a href={excel} download>
                Download
              </a>{" "}
              )
            </li>
            <li>
              Before submitting, kindly verify that your Excel sheet matches the
              required format and that all fields are filled correctly.
            </li>
          </ul>
          <p>
            Your attention to detail ensures a seamless process, and we greatly
            appreciate your cooperation. Thank you for your efforts!
          </p>
        </div>

        <div className="b2">
          <form onSubmit={handleSubmit}>
            <div className="g1">
              <input
                type="number"
                max={12}
                value={CLASS}
                readOnly
                required
                placeholder="Class"
              />
              <input
                type="text"
                value={SECTION}
                readOnly
                required
                placeholder="Section"
              />
            </div>

            <select
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              required
            >
              <option value="">Select Exam</option>
              <option value="MIDTERM1">MIDTERM1</option>
              <option value="MIDTERM2">MIDTERM2</option>
              <option value="MIDTERM3">MIDTERM3</option>
            </select>
            <input
              key={inputKey}
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileChange}
              required
              placeholder="Excel"
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Main;
