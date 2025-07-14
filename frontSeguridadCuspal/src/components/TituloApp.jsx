import React from "react";

const TituloApp = ({ colorTexto }) => {
  const nombreSistema = import.meta.env.REACT_APP_NOMBRE_SISTEMA;
  return (
    <div className={`text-center text-2xl ${colorTexto}`}>{nombreSistema}</div>
  );
};

export default TituloApp;
