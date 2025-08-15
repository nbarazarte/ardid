import * as React from "react";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Copyright from "../internals/components/Copyright";
import { useLocation } from "react-router-dom";

//Páginas que forman la lógica de negocio de la aplicación:
import Inicio from "../../businessLogic/Inicio";
import CrearDocumento from "../../businessLogic/CrearDocumento";
import BuscarDocumento from "../../businessLogic/BuscarDocumento";

export default function MainGrid() {
  const location = useLocation();
  const nombreSistema = import.meta.env.REACT_APP_NOMBRE_SISTEMA;
  return (
    <Box
      className="bg-transparent paso-tres"
      sx={{ width: "100%", maxWidth: { sm: "100%", md: "1700px" } }}
    >
      {/* cards */}

      <Typography
        className="text-center text-2xl pt-14"
        component="h2"
        variant="h6"
        sx={{ mb: 0 }}
      >
        <div
          /* style={
            location.pathname == "/inicio"
              ? { color: "#111", fontWeight: "bold" }
              : {}
          } */
        >
          {nombreSistema}
        </div>
      </Typography>

      <Grid
        container
        spacing={2}
        columns={12}
        sx={{ mb: (theme) => theme.spacing(2) }}
      >
        {/* Aquí se renderizan las páginas segun la ruta que se este mostrando */}
        {location.pathname == "/inicio" && <Inicio />}
        {location.pathname == "/guardar" && <CrearDocumento />}
        {location.pathname == "/buscar" && <BuscarDocumento />}
      </Grid>

      <Copyright sx={{ my: 14 }} />
    </Box>
  );
}
