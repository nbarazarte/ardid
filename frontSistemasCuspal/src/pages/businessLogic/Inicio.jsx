import React from "react";
import Lottie from "lottie-react";
import documento from "../../assets/LottieFiles/Animation - 1751558503886.json";

const Inicio = () => {
  return (
    <div className="w-full bg-white shadow-lg rounded-lg p-8 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Descripción del Sistema
      </h1>
      <div className="flex items-center justify-center">
        <Lottie
          animationData={documento}
          loop={true}
          style={{ width: "20%", height: "20%" }}
        />
      </div>
      <p className="text-gray-700 text-lg mb-6">
        Guarda, busca y visualiza los documentos de puntos de cuenta con
        facilidad. Nuestra plataforma te permite llevar un historial para un
        mejor control y disponibilidad.
      </p>

      <ul className="text-left text-gray-600 list-disc list-inside space-y-2">
        <li>🎯 Guarda digitalmente los documentos</li>
        <li>🧾 Revisa tu historial en cualquier momento</li>
        <li>📲 Accede desde cualquier dispositivo</li>
      </ul>
    </div>
  );
};

export default Inicio;
