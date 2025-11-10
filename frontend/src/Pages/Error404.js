import React, { useState, useEffect } from "react";
import Ufooter from "../Components/Ufooter";
import Uheader from "../Components/Uheader";
import not_allowed from "../assets/ERROR_404.png";
import Layout from "../Components/Layout";

const Error404 = () => {
  return (
    <Layout>
      <div className="error404">
        <div className="w-full h-screen flex flex-col justify-center items-center">
          <img
            src={not_allowed}
            className="w-[600px] h-[600px] scale-50 lg:scale-100"
          />
          <span className="text-lg md:text-xl lg:text-2xl">
            Error 404 Page not found:(
          </span>
        </div>
      </div>
    </Layout>
  );
};

export default Error404;
