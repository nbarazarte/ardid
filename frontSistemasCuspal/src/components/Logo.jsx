import React, { useState } from "react";
import { useSelector } from "react-redux";
import logoCuspal from "../assets/images/cuspal-01.png";
import logoCuspalDark from "../assets/images/cuspal-01.png";

const Logo = () => {
  // Seleccionar estados desde Redux
  const { muiMode } = useSelector((state) => state.plantilla);
  //console.log(muiMode);

  return (
    <div className="flex justify-center">
      <img
        src={muiMode == "light" ? logoCuspal : logoCuspalDark}
        alt="Logo Cuspal"
        style={{ width: "70%", height: "auto" }}
      />
    </div>
  );
};

export default Logo;
