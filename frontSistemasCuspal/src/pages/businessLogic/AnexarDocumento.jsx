import { useEffect, useState } from "react";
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
import Lottie from "lottie-react";
import ErrorForm from "../../assets/LottieFiles/Animation - 1751622035697.json";
import SuccessForm from "../../assets/LottieFiles/Animation - 1751743150975.json";
import FileUploaded from "../../assets/LottieFiles/Animation - 1751744696926.json";
import FileTransfer from "../../assets/LottieFiles/Animation - 1751809722641.json";
import Loading from "../../assets/LottieFiles/AI loading.json";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import FormLabel from "@mui/material/FormLabel";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import "dayjs/locale/es"; // Importa el idioma español

dayjs.locale("es"); // Establece español como idioma por defecto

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

const AnexarDocumento = ({ selectedDoc }) => {
  const navigate = useNavigate();
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [loading, setLoading] = useState(true);
  const [titulo, setTitulo] = useState(selectedDoc?.titulo);
  const [status, setStatus] = useState(selectedDoc?.estatus_id);
  const [estatus, setEstatus] = useState([]);
  const [tipoDocumento, setTipoDocumento] = useState(selectedDoc?.tipo_id);
  const [documentos, setDocumentos] = useState([]);
  const [fechaCreacion, setFechaCreacion] = useState(
    selectedDoc?.fecha_documento
  );
  const [descripcion, setDescripcion] = useState(selectedDoc?.descripcion);
  const [archivo, setArchivo] = useState(false);
  const [formErrors, setFormErrors] = useState(false);
  const [mensajesError, setMensajesError] = useState([]);

  const [formSuccess, setFormSuccess] = useState(false);
  const [formSuccessMessage, setFormSuccessMessage] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  // Seleccionar estados desde Redux
  const usuarioId = useSelector((state) => state.plantilla.usuarioId);

  useEffect(() => {
    const fetchDatosMaestro = async () => {
      try {
        const tipo_documento = await axios.get(`${url}datos_maestro`, {
          headers,
          params: {
            str_tipo: "tipo_documento",
          },
        });

        const estatus_documentos = await axios.get(`${url}datos_maestro`, {
          headers,
          params: {
            str_tipo: "estatus",
          },
        });

        const archivos = await axios.get(`${url}archivos_documentos`, {
          headers,
          params: {
            documento_id: selectedDoc?.id,
          },
        });

        setDocumentos(tipo_documento.data);
        setEstatus(estatus_documentos.data);
        setFileList(archivos.data)
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDatosMaestro();
  }, []);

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
      nuevosErrores.push("Título del documento.");
      isValid = false;
    }

    if (!tipoDocumento) {
      nuevosErrores.push("Tipo de documento.");
      isValid = false;
    }

    if (!status) {
      nuevosErrores.push("Estatus del documento.");
      isValid = false;
    }

    if (!fechaCreacion || isNaN(Date.parse(fechaCreacion))) {
      nuevosErrores.push("La fecha del documento no es válida.");
      isValid = false;
    } else {
      // Construimos la fecha con hora local (evitando UTC implícito)
      const [year, month, day] = fechaCreacion.split("-").map(Number);
      const fechaDocumento = new Date(year, month - 1, day); // meses base 0
      const fechaActual = new Date();

      if (fechaDocumento.getTime() > fechaActual.getTime()) {
        nuevosErrores.push(
          "La fecha del documento no puede ser mayor a la fecha actual."
        );
        isValid = false;
      }
    }

    if (!archivo) {
      nuevosErrores.push("Archivo a subir.");
      isValid = false;
    }

    if (!descripcion) {
      nuevosErrores.push("Descripción del documento.");
      isValid = false;
    }

    setMensajesError(nuevosErrores);
    setFormErrors(!isValid);

    if (!isValid) return;

    try {
      setIsLoading(true); // Inicia el loading
      console.log("Documento a anexar en Anexar:", selectedDoc);

      const formData = new FormData();
      formData.append("archivo", archivo[0]);
      formData.append("str_titulo", titulo);
      formData.append("tipo_id", tipoDocumento);
      formData.append("estatus_id", status);
      formData.append("str_descripcion", descripcion);
      formData.append("fecha_documento", fechaCreacion);
      formData.append("usuario_id", usuarioId);

      // Crea una promesa que se resuelve en 5 segundos
      const delay = new Promise((resolve) => setTimeout(resolve, 1000));

      // Ejecuta ambas promesas en paralelo
      const [guardar] = await Promise.all([
        axios.post(`${url}anexarDocumentos/upload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${tokenApi}`,
          },
        }),
        delay,
      ]);

      setFormSuccess(true);
      setFormSuccessMessage("Documento guardado con éxito");
    } catch (error) {
      console.log(
        "Error al guardar documento:",
        error.response?.data || error.message
      );
    } finally {
      setIsLoading(false); // Finaliza el loading
    }
  };

  return (
    <>
      {loading == false ? (
        <Box
          component="form"
          onSubmit={handleSubmit}
          //sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
          sx={{ "& .MuiTextField-root": { m: 1, width: "100%" } }}
          /* sx={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                gap: 2,
              }} */

          noValidate
          autoComplete="off"
          className="w-full flex justify-center items-center bg-transparent"
        >
          <div className="w-full max-w-4xl pt-6 pb-6">
            {formErrors && (
              <>
                <div className="flex flex-row gap-2">
                  <Lottie
                    animationData={ErrorForm}
                    loop={true}
                    style={{ width: "20px", height: "20px" }}
                  />
                  <p className="text-base font-extralight text-red-500">
                    Faltan los siguientes campos:
                  </p>
                </div>

                <ul className="text-sm text-left mb-6 font-extralight text-red-500">
                  {mensajesError.map((mensaje, index) => (
                    <li key={index}>{mensaje}</li>
                  ))}
                </ul>
              </>
            )}

            {isLoading && (
              <div className="flex flex-col items-center justify-center w-full px-4">
                <Lottie
                  animationData={FileTransfer}
                  loop={true}
                  style={{ width: "100%", maxWidth: "460px" }}
                />
                <p className="text-2xl text-gray-500 mt-0 text-center">
                  Transfiriendo documento...
                </p>
              </div>
            )}

            {formSuccess && (
              <div className="flex flex-col justify-center items-center gap-3">
                <div className="flex flex-row gap-2 justify-center">
                  <Lottie
                    animationData={SuccessForm}
                    loop={true}
                    style={{ width: "30px", height: "30px" }}
                  />
                  <p className="text-2xl font-extralight text-green-500">
                    {formSuccessMessage}
                  </p>
                </div>

                <Lottie
                  animationData={FileUploaded}
                  loop={true}
                  style={{ width: "200px", height: "200px" }}
                />

                <Button
                  type="button"
                  variant="contained"
                  onClick={() => (window.location.href = "/guardar")}
                  className="w-60"
                >
                  Guardar otro documento
                </Button>
              </div>
            )}

            {!formSuccess && !isLoading && (
              <>
                <p className="text-base text-left mb-6 font-semibold">
                  Datos del documento
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormControl variant="outlined" sx={{ m: 1, minWidth: 120 }}>
                    <TextField
                      id="titulo"
                      name="titulo"
                      placeholder="Título del documento"
                      defaultValue={titulo}
                      //variant="outlined"
                      //autoFocus
                      required
                      fullWidth
                      onChange={(e) => setTitulo(e.target.value)}
                    />
                  </FormControl>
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
                        <MenuItem key={option.id} value={option.id}>
                          {option.str_nombre}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="tipo-label">
                      Estatus del documento
                    </InputLabel>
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
                        <MenuItem key={option.id} value={option.id}>
                          {option.str_nombre}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  <LocalizationProvider
                    dateAdapter={AdapterDayjs}
                    adapterLocale="es"
                  >
                    <DemoContainer components={["DatePicker"]}>
                      <DatePicker
                        format="DD-MM-YYYY"
                        required
                        id="fechaCreacion"
                        name="fechaCreacion"
                        label="Fecha del Documento"
                        value={fechaCreacion ? dayjs(fechaCreacion) : null}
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
                      //accept=".pdf,.jpg,.jpeg,.png"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        const tiposPermitidos = [
                          "application/pdf",
                          //"image/jpeg",
                          //"image/png",
                        ];
                        if (file && !tiposPermitidos.includes(file.type)) {
                          alert(
                            "Tipo de archivo no permitido. Solo PDF, JPG o PNG."
                          );
                          return;
                        }
                        setArchivo(e.target.files);
                      }}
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
                      defaultValue={descripcion}
                      //style={{ width: 600 }}
                      className="border p-2 rounded w-full"
                      onChange={(e) => setDescripcion(e.target.value)}
                    />
                  </div>
                </div>

                <Stack
                  spacing={2}
                  direction="row"
                  className="justify-center pt-6"
                >
                  <Button type="submit" variant="contained">
                    Guardar
                  </Button>
                </Stack>
              </>
            )}
          </div>
        </Box>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <Lottie
            animationData={Loading}
            loop={true}
            style={{ width: "20%", height: "20%" }}
          />
        </div>
      )}
    </>
  );
};

export default AnexarDocumento;
