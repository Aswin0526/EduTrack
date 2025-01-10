import React from "react";

function Ufooter() {
  const style = {
    borderTop: "1px solid darkblue",
    padding: "10px",
    textAlign: "center",
    color: "darkblue",
  };
  return (
    <div className="Ufooter" style={style}>
      <p>
        Designed and developed by{" "}
        <a href="https://www.linkedin.com/company/wee2b/">Wee2b</a>
      </p>
    </div>
  );
}

export default Ufooter;
