import React from "react";
import ReactDOM from "react-dom/client";
import { StyledEngineProvider } from "@mui/material/styles";
import { TourProvider } from "@reactour/tour";
import { components } from "@reactour/tour";
import { Provider } from "react-redux";
import { store } from "./store/store";
import App from "./App";
import "./index.css";

function Badge({ children }) {
  return (
    <components.Badge
      styles={{ badge: (base) => ({ ...base, backgroundColor: "blue" }) }}
    >
      {children}
    </components.Badge>
  );
}

function Close({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ position: "absolute", right: 0, top: 0, color: "black" }}
      className="font-semibold m-2"
    >
      x
    </button>
  );
}

const steps = [
  {
    selector: ".paso-uno",
    content: (
      <div className="text-black font-extralight m-2">
        Muestra la página actual
      </div>
    ),
  },
  {
    selector: ".paso-dos",
    content: (
      <div className="text-black font-extralight m-2">
        Cambia el tema de la aplicación
      </div>
    ),
  },
  {
    selector: ".paso-tres",
    content: (
      <div className="text-black font-extralight m-2">
        Muestra el título de la aplicación
      </div>
    ),
  },
  {
    selector: ".paso-cuatro",
    content: (
      <div className="text-black font-extralight m-2">
        Contenido de la aplicación
      </div>
    ),
  },
  {
    selector: ".paso-cinco",
    content: (
      <div className="text-black font-extralight m-2">Muestra el usuario</div>
    ),
  },
  {
    selector: ".paso-seis",
    content: (
      <div className="text-black font-extralight m-2">
        Salir de la aplicación
      </div>
    ),
  },
];

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <StyledEngineProvider injectFirst>
        <TourProvider steps={steps} components={{ Badge, Close }}>
          <App />
        </TourProvider>
      </StyledEngineProvider>
    </Provider>
  </React.StrictMode>
);
