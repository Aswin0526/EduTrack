import React from "react";
import { ImCross } from "react-icons/im";
import { motion, AnimatePresence } from "framer-motion";

const Popup = ({ visible, setvisible, title, children }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-gray-600 bg-opacity-50 backdrop-blur-md z-[10]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setvisible(false)}
        >
          <motion.div
            className="w-[90vw] min-h-[40vh] max-h-[80vh] rounded-xl bg-white overflow-y-hidden overflow-x-hidden"
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 150, damping: 12 }}
            onClick={(e) => e.stopPropagation()}
          >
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Popup;
