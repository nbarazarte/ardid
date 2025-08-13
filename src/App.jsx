import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";
import ReactGA from "react-ga";
import "./styles.css";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas as solidIcons } from "@fortawesome/free-solid-svg-icons";
import { fab as brandIcons } from "@fortawesome/free-brands-svg-icons";
import { far as regularIcons } from "@fortawesome/free-regular-svg-icons";

// Auth Pages
import Entrar from "./pages/auth/entrar/SignIn";
import Registrar from "./pages/auth/registrar/SignUp";
// Layout de la aplicación
import Layout from "./pages/layout/Layout";

library.add(solidIcons, brandIcons, regularIcons); // Añade conjuntos de íconos

// Inicializa Google Analytics con tu ID de medición
ReactGA.initialize(import.meta.env.REACT_APP_URL_GOOGLE_ANALITICS);

const RouteChangeTracker = () => {
  const location = useLocation();

  useEffect(() => {
    ReactGA.pageview(location.pathname + location.search);
  }, [location]);

  return null;
};

function App() {
  const token = localStorage.getItem("token");
  //const prefijo = `/${import.meta.env.REACT_APP_PREFIJO}/`
  const prefijo = `/`

  return (
    <Router basename={prefijo}> {/* basename="/" */}
      <RouteChangeTracker /> {/* Este componente rastrea los cambios de ruta */}
      <div className="">
        <Routes>
          <Route path="/" element={<Entrar />} />
          <Route path="/registrar" element={<Registrar />} />
          <Route
            path="/inicio"
            element={token ? <Layout /> : <Navigate to="/" />}
          />
          <Route
            path="/guardar"
            element={token ? <Layout /> : <Navigate to="/" />}
          />
          <Route
            path="/buscar"
            element={token ? <Layout /> : <Navigate to="/" />}
          />
          <Route
            path="/eliminar"
            element={token ? <Layout /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
