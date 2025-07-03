import * as React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Stack from "@mui/material/Stack";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const documentos = [
  { value: "Seleccione" },
  { value: "Punto de Cuenta" },
  { value: "Acta de Asamblea" },
];

const estatus = [
  { value: "Seleccione" },
  { value: "Aprobado" },
  { value: "Pendiente" },
];

const GuardarPuntoCuenta = () => {
  return (
    <Box
      component="form"
      sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
      noValidate
      autoComplete="off"
      className="w-full flex justify-center"
    >
      <div className="w-full max-w-4xl pt-6">
        <p className="text-base text-left mb-6 font-semibold ">
          Guardar Documento
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            required
            id="outlined-required"
            label="Título o Asunto"
            defaultValue=""
          />

          <TextField
            id="outlined-select-documentos"
            select
            label="Tipo de Documento"
            defaultValue="Seleccione"
          >
            {documentos.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            id="outlined-select-estatus"
            select
            label="Estatus"
            defaultValue="Seleccione"
          >
            {estatus.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.value}
              </MenuItem>
            ))}
          </TextField>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker label="Fecha de Creación" />
            </DemoContainer>
          </LocalizationProvider>

          <Button
            component="label"
            role={undefined}
            variant="contained"
            tabIndex={-1}
            startIcon={<CloudUploadIcon />}
          >
            Seleccione un archivo
            <VisuallyHiddenInput
              type="file"
              onChange={(event) => console.log(event.target.files)}
              multiple
            />
          </Button>

          {/* Centrado del Textarea */}
          <div className="md:col-span-3 flex justify-center">
            <TextareaAutosize
              maxRows={6}
              aria-label="maximum height"
              placeholder="Descripción del documento"
              defaultValue=""
              //style={{ width: 600 }}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        <Stack spacing={2} direction="row" className="justify-center pt-6">
          <Button variant="contained">Guardar</Button>
        </Stack>
      </div>
    </Box>
  );
};

export default GuardarPuntoCuenta;
