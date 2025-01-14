import React from "react";
import Uheader from "./Uheader";
import Ufooter from "./Ufooter";
const Layout = ({ isAdmin, classSection, username, children }) => {
  return (
    <>
      <Uheader
        isAdmin={isAdmin}
        classSection={classSection}
        username={username}
        children={children}
      />

      <Ufooter />
    </>
  );
};

export default Layout;
