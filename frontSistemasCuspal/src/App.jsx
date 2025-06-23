import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate, useLocation } from 'react-router-dom';
import ReactGA from 'react-ga';
import './styles.css';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas as solidIcons } from '@fortawesome/free-solid-svg-icons';
import { fab as brandIcons } from '@fortawesome/free-brands-svg-icons';
import { far as regularIcons } from '@fortawesome/free-regular-svg-icons';

import Inicio from './components/Inicio';
import Entrar from './pages/entrar/SignIn'
import Entrada from './components/Entrar'
import Registrar from './pages/registrar/SignUp';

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
  const token = localStorage.getItem('token');

  return (
    <Router basename="/">
      <RouteChangeTracker />  {/* Este componente rastrea los cambios de ruta */}
      <div className=''>

        <Routes>
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/registrar" element={<Registrar />} />
          <Route path="/inicio" element={token ? <Inicio /> : <Navigate to="/entrar" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
