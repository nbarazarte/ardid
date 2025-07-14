import React, { useState } from "react";
import { useSelector } from "react-redux";
import logoCuspal from "../assets/images/cuspal-01-light.png";
import logoCuspalDark from "../assets/images/cuspal-01-dark.png";

const Logo = ({ modo }) => {
  // Seleccionar estados desde Redux
  const { muiMode } = useSelector((state) => state.plantilla);
  //console.log(muiMode);

  return (
    <div className="flex justify-center">
      {modo ? (
        <img
          src={logoCuspalDark}
          alt="Logo Cuspal"
          style={{ width: "70%", height: "auto" }}
        />
      ) : (
        <img
          src={muiMode == "light" ? logoCuspal : logoCuspalDark}
          alt="Logo Cuspal"
          style={{ width: "70%", height: "auto" }}
        />
      )}
    </div>
  );
};

export default Logo;
