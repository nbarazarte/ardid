import * as React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Copyright from "../internals/components/Copyright";
import { useLocation } from "react-router-dom";

//Páginas que forman la lógica de negocio de la aplicación:
import Inicio from "../../businessLogic/Inicio";
import GuardarPuntoCuenta from "../../businessLogic/GuardarPuntoCuenta";
import BuscarPuntoCuenta from "../../businessLogic/BuscarPuntoCuenta";
import EliminarPuntoCuenta from "../../businessLogic/EliminarPuntoCuenta";

export default function MainGrid() {
  const location = useLocation();
  const nombreSistema = import.meta.env.REACT_APP_NOMBRE_SISTEMA;
  return (
    <Box
      className="bg-transparent"
      sx={{ width: "100%", maxWidth: { sm: "100%", md: "1700px" } }}
    >
      {/* cards */}

      <Typography
        className="text-center text-2xl pt-14"
        component="h2"
        variant="h6"
        sx={{ mb: 0 }}
      >
        <div className="paso-tres">{nombreSistema}</div>
      </Typography>

      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
        className="paso-cuatro"
      >
        {/* Aquí se renderizan las páginas segun la ruta que se este mostrando */}
        {location.pathname == "/inicio" && <Inicio />}
        {location.pathname == "/guardar" && <GuardarPuntoCuenta />}
        {location.pathname == "/buscar" && <BuscarPuntoCuenta />}
        {location.pathname == "/eliminar" && <EliminarPuntoCuenta />}
      </Grid>

      <Copyright sx={{ my: 4 }} />
    </Box>
  );
}
