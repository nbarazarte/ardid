import React from "react";
import logoCuspal from "../assets/images/cuspal-01.png";

const Logo = () => {
  return (
    <div className="flex justify-center">
      <img
        src={logoCuspal}
        alt="Logo Cuspal"
        style={{ width: "70%", height: "auto" }}
      />
    </div>
  );
};

export default Logo;
