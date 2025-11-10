import React, { useEffect, useRef } from "react";
import { FaArrowCircleDown } from "react-icons/fa";
const DropdownComp = ({ children, visible, setvisible, value }) => {
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  useEffect(() => {
    // Function to handle clicks outside the dropdown
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setvisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="relative drop-button p-3">
      <button
        className={`p-3   rounded-lg hover:bg-violet-100 hover:text-violet-800
          text-sm lg:text-lg  flex align-middle items-center gap-3 
          ${
            visible
              ? "border-2 border-violet-200  bg-violet-100  text-violet-800"
              : "text-white bg-violet-800"
          }`}
        onClick={() => {
          setvisible(!visible);
        }}
        ref={buttonRef}
      >
        {value} <FaArrowCircleDown />
      </button>
      {visible && (
        <div
          className="menu absolute mt-2 flex flex-col align-middle items-center justify-center border-2 
        border-gray text-sm lg:text-lg rounded-md bg-white"
          ref={dropdownRef}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default DropdownComp;
