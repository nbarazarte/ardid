import { useEffect, useState, Fragment, useRef } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Lottie from "lottie-react";
import ErrorForm from "../../assets/LottieFiles/Animation - 1751622035697.json";
import FileTransfer from "../../assets/LottieFiles/Animation - 1751809722641.json";
import DeleteFile from "../../assets/LottieFiles/Delete Bin.json";
import Loading from "../../assets/LottieFiles/AI loading.json";
import axios from "axios";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import { useSelector } from "react-redux";
import Paper from "@mui/material/Paper";
import Draggable from "react-draggable";
import dayjs from "dayjs";
import "dayjs/locale/es"; // Importa el idioma español
import { Modal, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import PreviewIcon from "@mui/icons-material/Preview";

dayjs.locale("es"); // Establece español como idioma por defecto

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  height: "80%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 2,
  overflow: "auto",
};

function PaperComponent(props) {
  const nodeRef = useRef(null);
  return (
    <Draggable
      nodeRef={nodeRef}
      handle="#draggable-dialog-title"
      cancel={'[class*="MuiDialogContent-root"]'}
    >
      <Paper {...props} ref={nodeRef} />
    </Draggable>
  );
}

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

const AgregarAnexos = ({ selectedDoc, handleCloseAnexar }) => {
  const getFileName = (ext) => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const fecha = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(
      now.getDate()
    )}`;
    const hora = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    const correlativo = selectedDoc?.correlativo
      ? `_${selectedDoc.correlativo}`
      : "";
    const tipo = selectedDoc?.tipo
      ? `_${selectedDoc.tipo.replace(/\s+/g, "_")}`
      : "";
    return `ardid${correlativo}${tipo}_${fecha}${hora}.${ext}`;
  };

  // Generar string de fecha y hora para título
  const getTituloFechaHora = () => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const fecha = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )}`;
    const hora = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(
      now.getSeconds()
    )}`;
    const correlativo = selectedDoc?.correlativo
      ? `Nº Correlativo: ${selectedDoc.correlativo}\n`
      : "";
    const tipo = selectedDoc?.tipo ? `Tipo: ${selectedDoc.tipo}\n` : "";
    return `Archivador digital de documentos\n${correlativo}${tipo}${fecha} ${hora}`;
  };

  // Función para exportar a PDF
  const exportarPDF = () => {
    const doc = new jsPDF();
    // Título en el PDF
    doc.setFontSize(14);
    doc.text(getTituloFechaHora(), 15, 20);
    // Aumentar el espacio debajo del título
    const espacioTitulo = 40; // posición Y para la tabla (más espacio)
    const columns = [
      { header: "ID", dataKey: "id" },
      { header: "Estatus", dataKey: "estatus" },
      { header: "Fecha de creación", dataKey: "fecha_creacion" },
      { header: "Subido Por", dataKey: "usuario" },
      { header: "Observación", dataKey: "observacion" },
    ];
    const rows = fileList.map((row) => ({
      id: row.id,
      estatus: row.estatus,
      fecha_creacion: row.fecha_creacion,
      usuario: row.usuario,
      observacion: row.observacion,
    }));
    autoTable(doc, {
      columns,
      body: rows,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [41, 128, 185] },
      margin: { top: espacioTitulo },
      startY: espacioTitulo,
    });
    doc.save(getFileName("pdf"));
  };

  // Función para exportar a Excel
  const exportarExcel = () => {
    // Agregar título como varias filas (una por línea)
    const tituloLineas = getTituloFechaHora().split("\n");
    const datos = tituloLineas.map((linea) => [linea]);
    datos.push([]); // fila vacía
    datos.push([
      "ID",
      "Estatus",
      "Fecha de creación",
      "Subido Por",
      "Observación",
    ]);
    fileList.forEach((row) => {
      datos.push([
        row.id,
        row.estatus,
        row.fecha_creacion,
        row.usuario,
        row.observacion,
      ]);
    });
    const ws = XLSX.utils.aoa_to_sheet(datos);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Documentos");
    XLSX.writeFile(wb, getFileName("xlsx"));
  };
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [loading, setLoading] = useState(true);
  const [observacion, setObservacion] = useState("");
  const [archivo, setArchivo] = useState(false);
  const [formErrors, setFormErrors] = useState(false);
  const [mensajesError, setMensajesError] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  // Seleccionar estados desde Redux
  const usuarioId = useSelector((state) => state.plantilla.usuarioId);
  const [openDialogo, setOpenDialogo] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [open, setOpen] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileType, setFileType] = useState("");

  const [modificado, setModificado] = useState(null);
  const [accion, setAccion] = useState("");

  const handleDeleteClick = (doc) => {
    setSelectedDocument(doc);
    handleClickOpen();
  };

  const handleClickOpen = () => {
    setOpenDialogo(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setAccion("eliminar");
      handleCloseDialogo();
      setModificado(false);
      setIsLoading(true); // Inicia el loading

      // Crea una promesa que se resuelve en 5 segundos
      const delay = new Promise((resolve) => setTimeout(resolve, 1000));

      // Ejecuta ambas promesas en paralelo
      const response = await Promise.all([
        axios.delete(
          `${
            import.meta.env.REACT_APP_URL_API_LOCAL
          }anexo/${selectedDocument}`,
          {
            headers,
          }
        ),
        delay,
      ]);

      // Aquí puedes actualizar la tabla si usas DataGrid con server-side o refetch
      setOpenDeleteModal(false);
      setSelectedDocument(null);

      console.log(response[0].data);

      if (response[0].data == "Anexo eliminado") {
        handleCloseAnexar();
      }

      //window.location.href = "/buscar";
    } catch (error) {
      console.error("Error al eliminar:", error);
    } finally {
      setModificado(true);
      setIsLoading(false); // Finaliza el loading
    }
  };

  const handleClose = () => setOpen(false);

  const handleCloseDialogo = () => {
    setOpenDialogo(false);
  };

  const handleCloseDialogoEliminar = () => {
    handleConfirmDelete();
  };

  const handleOpen = (url) => {
    console.log(url);

    setPreviewUrl(url);
    const extension = url.split(".").pop().toLowerCase();
    setFileType(extension);
    setOpen(true);
  };

  useEffect(() => {
    const fetchDatosMaestro = async () => {
      try {
        const archivos = await axios.get(`${url}archivos_anexos`, {
          headers,
          params: {
            documento_id: selectedDoc?.id,
          },
        });

        setFileList(archivos.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDatosMaestro();
  }, [modificado, loading]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    let isValid = true;
    const nuevosErrores = [];

    if (!archivo) {
      nuevosErrores.push("Archivo a subir.");
      isValid = false;
    }

    if (!observacion) {
      nuevosErrores.push("Observación del archivo.");
      isValid = false;
    }

    setMensajesError(nuevosErrores);
    setFormErrors(!isValid);

    if (!isValid) return;

    try {
      setAccion("anexar");
      setModificado(false);
      setIsLoading(true); // Inicia el loading
      //console.log("Archivo a anexar en Anexar:", selectedDoc);

      const formData = new FormData();
      formData.append("archivo", archivo[0]);
      formData.append("documento_id", selectedDoc.id);
      formData.append("observacion", observacion);
      formData.append("usuario_id", usuarioId);

      // Crea una promesa que se resuelve en 5 segundos
      const delay = new Promise((resolve) => setTimeout(resolve, 1000));

      // Ejecuta ambas promesas en paralelo y obtén la respuesta de anexar
      const [anexarResponse] = await Promise.all([
        axios.post(`${url}anexar/upload`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${tokenApi}`,
          },
        }),
        delay,
      ]);
      //const archivo_id = anexarResponse.data.id;

      //console.log("Archivo anexado:", archivo_id);
    } catch (error) {
      console.log(
        "Error al anexar al documento:",
        error.response?.data || error.message
      );
    } finally {
      setModificado(true);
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
            {/* Botones de exportación PDF y Excel con colores igual que BuscarDocumento.jsx */}
            <div className="flex flex-row gap-4 mb-4 justify-end">
              <Button
                variant="contained"
                color="success"
                onClick={exportarExcel}
              >
                Exportar a Excel
              </Button>
              <Button variant="contained" color="primary" onClick={exportarPDF}>
                Exportar a PDF
              </Button>
            </div>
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

            {isLoading && accion === "anexar" && (
              <div className="flex flex-col items-center justify-center w-full px-4">
                <Lottie
                  animationData={FileTransfer}
                  loop={true}
                  style={{ width: "100%", maxWidth: "460px" }}
                />
                <p className="text-2xl text-gray-500 mt-0 text-center">
                  Agregando anexo...
                </p>
              </div>
            )}

            {isLoading && accion === "eliminar" && (
              <div className="flex flex-col items-center justify-center w-full px-4">
                <Lottie
                  animationData={DeleteFile}
                  loop={true}
                  style={{ width: "100%", maxWidth: "460px" }}
                />
                <p className="text-2xl text-gray-500 mt-0 text-center">
                  Eliminando anexo...
                </p>
              </div>
            )}

            {!isLoading && (
              <>
                <p className="text-base text-left mb-6 font-semibold">
                  Nº Correlativo: {selectedDoc.correlativo}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    component="label"
                    role={undefined}
                    variant="contained"
                    tabIndex={-1}
                    startIcon={<CloudUploadIcon />}
                  >
                    Seleccione el anexo
                    <VisuallyHiddenInput
                      required
                      id="archivo"
                      name="archivo"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      //accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        const tiposPermitidos = [
                          "application/pdf",
                          "image/jpeg",
                          "image/jpg",
                          "image/png",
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

                  {/* Centrado del Textarea con etiquetas */}
                  <div className="md:col-span-3 flex justify-center gap-3">
                    <div className="flex flex-col w-full">
                      <label
                        htmlFor="observacion"
                        className="mb-1 text-sm font-medium text-gray-700"
                      >
                        Observación del archivo
                      </label>
                      <TextareaAutosize
                        required
                        id="observacion"
                        name="observacion"
                        maxRows={6}
                        aria-label="maximum height"
                        placeholder="Observación del anexo"
                        defaultValue={observacion}
                        className="border p-2 rounded w-full"
                        onChange={(e) => setObservacion(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Stack
                  spacing={2}
                  direction="row"
                  className="justify-center pt-6"
                >
                  <Button type="submit" variant="contained">
                    Anexar al documento
                  </Button>
                </Stack>

                <TableContainer component={Paper}>
                  <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell align="right">Fecha de creación</TableCell>
                        <TableCell align="right">Subido Por</TableCell>
                        <TableCell align="right">Observación</TableCell>
                        <TableCell align="right">Acciones</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {fileList.map((row) => (
                        <TableRow
                          key={row.id}
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell component="th" scope="row">
                            {row.id}
                          </TableCell>
                          <TableCell align="right">
                            {row.fecha_creacion}
                          </TableCell>
                          <TableCell align="right">{row.usuario}</TableCell>
                          <TableCell align="right">{row.observacion}</TableCell>
                          <TableCell align="right">
                            <div className="flex flex-col gap-1 items-center justify-center">
                              <div className="flex flex-row gap-2 items-center justify-center mt-2">
                                <div className="flex flex-row gap-2">
                                  <Tooltip title="Ver anexo" arrow>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleOpen(
                                          `${
                                            import.meta.env
                                              .REACT_APP_URL_API_LOCAL_VER
                                          }uploads/${row.str_ruta_archivo
                                            .split("/")
                                            .pop()}`
                                        )
                                      }
                                      className="text-yellow-500 hover:underline"
                                    >
                                      <PreviewIcon fontSize="small" />
                                    </button>
                                  </Tooltip>

                                  <Tooltip title="Descargar anexo" arrow>
                                    <a
                                      href={`${
                                        import.meta.env.REACT_APP_URL_API_LOCAL
                                      }descargar/${row.str_ruta_archivo
                                        .split("/")
                                        .pop()}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      download={row.str_ruta_archivo
                                        .split("/")
                                        .pop()}
                                      className="text-green-600 hover:underline"
                                    >
                                      <CloudDownloadIcon fontSize="small" />
                                    </a>
                                  </Tooltip>

                                  <Tooltip title="Eliminar anexo" arrow>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleDeleteClick(row.archivo_id)
                                      }
                                      className="text-red-600 hover:underline"
                                    >
                                      <DeleteForeverIcon fontSize="small" />
                                    </button>
                                  </Tooltip>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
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

      {/* Diálogo de confirmación de eliminación */}
      <Fragment>
        <Dialog
          open={openDialogo}
          onClose={handleClose}
          PaperComponent={PaperComponent}
          aria-labelledby="draggable-dialog-title"
        >
          <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
            Eliminar anexo del documento {selectedDoc?.titulo}
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              ¿Estás seguro de que deseas eliminar el anexo del documento{" "}
              <strong>{selectedDoc?.titulo || "seleccionado"}</strong>? Esta
              acción no se puede deshacer.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleCloseDialogo}>
              Cancelar
            </Button>
            <Button onClick={handleCloseDialogoEliminar}>Eliminar</Button>
          </DialogActions>
        </Dialog>
      </Fragment>

      {/* Ver el documento */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Vista previa del documento</Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box mt={2} height="90%">
            {fileType === "pdf" ? (
              <iframe
                src={previewUrl}
                width="100%"
                height="100%"
                title="Vista previa PDF"
              />
            ) : fileType.match(/(jpg|jpeg|png|gif|webp)/) ? (
              <img
                src={previewUrl}
                alt="Vista previa"
                style={{ maxWidth: "100%", maxHeight: "100%" }}
              />
            ) : (
              <Typography variant="body2">
                No se puede previsualizar este tipo de archivo.
              </Typography>
            )}
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default AgregarAnexos;
