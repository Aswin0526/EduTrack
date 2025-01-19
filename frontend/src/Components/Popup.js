import React from "react";
import { ImCross } from "react-icons/im";

const Popup = ({ visible, setvisible, title, children }) => {
  return (
    <div
      className={`absolute top-0 left-0 w-full h-full bg-black bg-opacity-50
     justify-center align-middle items-center z-[50] ${
       visible ? "flex" : "hidden"
     }`}
    >
      <div className="w-[90vw] min-h-[40vh] max-h-[80vh] rounded-xl bg-white overflow-y-hidden overflow-x-hidden">
        <div className="w-full  bg-violet-800 flex items-center p-5 rounded-tl-xl rounded-tr-xl">
          <h1 className="mr-auto text-xl font-semibold text-white capitalize">
            {title}
          </h1>
          <ImCross
            className="text-xl text-white ml-auto hover:scale-110 hover:cursor-pointer"
            onClick={() => setvisible(false)}
          />
        </div>
        <div className="w-full overflow-y-auto max-h-[70vh]  overflow-x-hidden flex flex-col items-center p-5">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Popup;
