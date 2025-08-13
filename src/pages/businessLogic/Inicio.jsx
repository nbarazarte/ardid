import React from "react";
import Box from "@mui/material/Box";
import Lottie from "lottie-react";
import documento from "../../assets/LottieFiles/Animation - 1751558503886.json";
import Logo from "../../components/Logo";

const Inicio = () => {
  return (
    <Box
      component="form"
      sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
      noValidate
      autoComplete="off"
      className="w-full flex justify-center"
    >
      <div className="max-w-screen-xl rounded-lg p-0 text-center">
        <div className="flex items-center justify-center pb-8 pt-8">
          {/* <Lottie
            animationData={documento}
            loop={true}
            style={{ width: "20%", height: "20%" }}
          /> */}
          {/* <Logo/> */}
        </div>
        {/* <p className="text-lg">
          Archiva digitalmente los documentos de Puntos de Cuenta y Actas de Asamblea de la CUSPAL con
          facilidad. <br/>Nuestra plataforma te permite llevar un historial para un
          mejor control y disponibilidad de los archivos.
        </p>

        <ul className="text-left list-disc list-inside">
          <li>🎯 Guarda digitalmente los documentos de Puntos de Cuenta y Actas de Asamblea.</li>
          <li>🧾 Revisa el historial en cualquier momento.</li>
          <li>📲 Accede desde cualquier dispositivo.</li>
        </ul> */}
      </div>
    </Box>
  );
};

export default Inicio;
