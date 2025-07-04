import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Stack from "@mui/material/Stack";

import { useNavigate } from "react-router-dom";
import axios from "axios";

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
  { value: "Punto de Cuenta" },
  { value: "Acta de Asamblea" },
];

const estatus = [{ value: "Aprobado" }, { value: "Pendiente" }];

const GuardarPuntoCuenta = () => {
  const [titulo, setTitulo] = useState("");
  const [status, setStatus] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("");
  const [fechaCreacion, setFechaCreacion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [archivo, setArchivo] = useState(false);
  const [formErrors, setFormErrors] = useState(false);
  const [mensajesError, setMensajesError] = useState([]);

  const handleChangeTipoDocumento = (event) => {
    setTipoDocumento(event.target.value);
  };

  const handleChangeEstatus = (event) => {
    setStatus(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    let isValid = true;
    const nuevosErrores = [];

    if (!titulo) {
      nuevosErrores.push("* Debe ingresar el título del documento.");
      isValid = false;
    }

    if (!tipoDocumento) {
      nuevosErrores.push("* Debe seleccionar el tipo de documento.");
      isValid = false;
    }

    if (!status) {
      nuevosErrores.push("* Debe seleccionar el estatus del documento.");
      isValid = false;
    }

    if (!fechaCreacion) {
      nuevosErrores.push("* Debe seleccionar la fecha de creación.");
      isValid = false;
    }

    if (!archivo) {
      nuevosErrores.push("* Debe seleccionar un archivo.");
      isValid = false;
    }

    if (!descripcion) {
      nuevosErrores.push("* Debe indicar una descripción del documento.");
      isValid = false;
    }

    setMensajesError(nuevosErrores);
    setFormErrors(!isValid);

    if (!isValid) return;

    alert("Enviando");
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
        className="w-full flex justify-center"
      >
        <div className="w-full max-w-4xl pt-6">
          {formErrors && (
            <>
              <p className="text-base font-extralight text-red-500">
                Faltan los siguientes campos:
              </p>
              <ul className="text-sm text-left mb-6 font-extralight text-red-500">
                {mensajesError.map((mensaje, index) => (
                  <li key={index}>{mensaje}</li>
                ))}
              </ul>
            </>
          )}

          <p className="text-base text-left mb-6 font-semibold">
            Guardar Documento
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              id="titulo"
              name="titulo"
              label="Título del documento"
              defaultValue=""
              variant="filled"
              fullWidth
              onChange={(e) => setTitulo(e.target.value)}
            />

            <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="tipo-label">Tipo de documento</InputLabel>
              <Select
                labelId="tipo-label"
                id="tipo"
                name="tipo"
                value={tipoDocumento}
                onChange={handleChangeTipoDocumento}
              >
                <MenuItem value="">
                  <em>Seleccione</em>
                </MenuItem>
                {documentos.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="tipo-label">Estatus del documento</InputLabel>
              <Select
                labelId="tipo-label"
                id="estatus"
                name="estatus"
                value={status}
                onChange={handleChangeEstatus}
              >
                <MenuItem value="">
                  <em>Seleccione</em>
                </MenuItem>
                {estatus.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker"]}>
                <DatePicker
                  required
                  id="fechaCreacion"
                  name="fechaCreacion"
                  label="Fecha de Creación"
                  onChange={(newValue) =>
                    setFechaCreacion(newValue?.format("YYYY-MM-DD"))
                  }
                />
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
                required
                id="archivo"
                name="archivo"
                type="file"
                onChange={(e) => setArchivo(e.target.files)}
                multiple
              />
            </Button>

            {/* Centrado del Textarea */}
            <div className="md:col-span-3 flex justify-center">
              <TextareaAutosize
                required
                id="descripcion"
                name="descripcion"
                maxRows={6}
                aria-label="maximum height"
                placeholder="Descripción del documento"
                defaultValue=""
                //style={{ width: 600 }}
                className="border p-2 rounded w-full"
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </div>
          </div>

          <Stack spacing={2} direction="row" className="justify-center pt-6">
            <Button type="submit" variant="contained">
              Guardar
            </Button>
          </Stack>
        </div>
      </Box>
    </>
  );
};

export default GuardarPuntoCuenta;
