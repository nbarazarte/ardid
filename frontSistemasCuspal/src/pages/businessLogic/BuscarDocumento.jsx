import { useState, useEffect, Fragment, useRef } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import FileUploadedActa from "../../assets/LottieFiles/Animation - 1751744696926.json";
import FileUploadedPunto from "../../assets/LottieFiles/Animation - 1751814764705.json";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import PreviewIcon from "@mui/icons-material/Preview";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AddToPhotosIcon from "@mui/icons-material/AddToPhotos";
import Tooltip from "@mui/material/Tooltip";
import { Modal, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Draggable from "react-draggable";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { esES as dataGridEsES } from "@mui/x-data-grid/locales";
import AnexarDocumento from "./AnexarDocumento";

const theme = createTheme({}, dataGridEsES);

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

const BuscarPuntoCuenta = () => {
  const [openDialogo, setOpenDialogo] = useState(false);

  const handleClickOpen = () => {
    setOpenDialogo(true);
  };

  const handleCloseDialogo = () => {
    setOpenDialogo(false);
  };

  const handleCloseDialogoEliminar = () => {
    handleConfirmDelete();
  };

  const navigate = useNavigate();
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [documentos, setDocumentos] = useState([]);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  const [selectedDoc, setSelectedDoc] = useState(null);

  const handleDeleteClick = (doc) => {
    setSelectedDoc(doc);
    /* setOpenDeleteModal(true); */
    handleClickOpen();
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
    setSelectedDoc(null);
  };

  const handleConfirmDelete = async () => {
    try {
      await axios.delete(
        `${import.meta.env.REACT_APP_URL_API_LOCAL}documentos/${
          selectedDoc.id
        }`,
        {
          headers,
        }
      );

      // Aquí puedes actualizar la tabla si usas DataGrid con server-side o refetch
      setOpenDeleteModal(false);
      setSelectedDoc(null);
      handleCloseDeleteModal();
      window.location.href = "/ardid/buscar";
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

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

  const [open, setOpen] = useState(false);
  const [openAnexar, setOpenAnexar] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileType, setFileType] = useState("");

  const columns = [
    //{ field: "id", headerName: "ID", width: 90 },
    { field: "correlativo", headerName: "Código", width: 90 },
    {
      field: "titulo",
      headerName: "Título",
      width: 200,
      editable: true,
    },
    {
      field: "tipo",
      headerName: "Tipo",
      width: 200,
      editable: true,
      renderCell: (params) => {
        return (
          <div className="flex flex-col gap-1 items-center justify-center">
            <div className="flex flex-row gap-2 items-center justify-center">
              <Lottie
                animationData={
                  params.value.includes("Acta")
                    ? FileUploadedActa
                    : FileUploadedPunto
                }
                loop={true}
                style={{ width: "40px", height: "40px" }}
              />
              {params.value}
            </div>
          </div>
        );
      },
    },
    {
      field: "estatus",
      headerName: "Estatus",
      //type: "number",
      width: 200,
      editable: true,
    },
    {
      field: "descripcion",
      headerName: "Descripción",
      sortable: false,
      width: 223,
    },
    {
      field: "fecha_documento",
      headerName: "Fecha",
      sortable: false,
      width: 200,
      renderCell: (params) => {
        const rawDate = params.value;
        if (!rawDate) return "";

        const [year, month, day] = rawDate.split("-");
        return `${day}-${month}-${year}`;
      },
    },
    {
      field: "usuario",
      headerName: "Subido por",
      sortable: false,
      width: 200,
    },
    {
      field: "str_ruta_archivo",
      headerName: "Acciones",
      sortable: false,
      width: 200,
      renderCell: (params) => {
        const fileUrl = params.value;
        const fileName = fileUrl.split("/").pop();
        const previewUrl = `${
          import.meta.env.REACT_APP_URL_API_LOCAL_VER
        }uploads/${fileName}`;
        const downloadUrl = `${
          import.meta.env.REACT_APP_URL_API_LOCAL
        }descargar/${fileName}`;

        return (
          <div className="flex flex-col gap-1 items-center justify-center">
            <div className="flex flex-row gap-2 items-center justify-center mt-2">
              <div className="flex flex-row gap-2">
                <Tooltip title="Ver detalle" arrow>
                  <button
                    onClick={() => handleOpen(previewUrl)}
                    className="text-yellow-500 hover:underline"
                  >
                    <PreviewIcon fontSize="small" />
                  </button>
                </Tooltip>

                {/* <Tooltip title="Abrir documento" arrow>
                  <button
                    onClick={() => handleOpen(previewUrl)}
                    className="text-blue-500 hover:underline"
                  >
                    <PictureAsPdfIcon fontSize="small" />
                  </button>
                </Tooltip>

                <Tooltip title="Descargar documento" arrow>
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={fileName}
                    className="text-green-600 hover:underline"
                  >
                    <CloudDownloadIcon fontSize="small" />
                  </a>
                </Tooltip> 
                
                <Tooltip title="Eliminar documento" arrow>
                  <button
                    onClick={() => handleDeleteClick(params.row)}
                    className="text-red-600 hover:underline"
                  >
                    <DeleteForeverIcon fontSize="small" />
                  </button>
                </Tooltip>
                
                */}

                <Tooltip title="Anexar documento" arrow>
                  <button
                    onClick={() => handleOpenAnexar(params.row)}
                    className="text-orange-500 hover:underline"
                  >
                    <AddToPhotosIcon fontSize="small" />
                  </button>
                </Tooltip>
              </div>
            </div>
          </div>
        );
      },
    },
  ];

  const handleOpen = (url) => {
    setPreviewUrl(url);
    const extension = url.split(".").pop().toLowerCase();
    setFileType(extension);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleOpenAnexar = (doc) => {
    //console.log("Documento a anexar:", doc);
    setSelectedDoc(doc);
    setOpenAnexar(true);
  };

  const handleCloseAnexar = () => setOpenAnexar(false);

  useEffect(() => {
    const fetchDocumentos = async () => {
      try {
        const documentosGuardados = await axios.get(`${url}documentos`, {
          headers,
        });

        setDocumentos(documentosGuardados.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDocumentos();
  }, []);

  const spanishLocale = {
    noRowsLabel: "Sin filas",
    toolbarDensity: "Densidad",
    toolbarDensityLabel: "Densidad",
    toolbarDensityCompact: "Compacto",
    toolbarDensityStandard: "Estándar",
    toolbarDensityComfortable: "Cómodo",
    columnMenuUnsort: "Sin orden",
    columnMenuSortAsc: "Ordenar ascendente",
    columnMenuSortDesc: "Ordenar descendente",
    columnMenuFilter: "Filtrar",
    columnMenuHideColumn: "Ocultar columna",
    columnMenuShowColumns: "Mostrar columnas",
    columnMenuManageColumns: "Administrar columnas",
    filterPanelInputPlaceholder: "Valor del filtro",
    filterOperatorContains: "Contiene",
    filterOperatorDoesNotContain: "No contiene",
    filterOperatorEquals: "Igual a",
    filterOperatorDoesNotEqual: "Distinto de",
    filterOperatorStartsWith: "Empieza con",
    filterOperatorEndsWith: "Termina con",
    filterOperatorIsAnyOf: "Es uno de",
    filterOperatorIs: "Es",
    filterOperatorNot: "No es",
    filterOperatorAfter: "Después de",
    filterOperatorOnOrAfter: "En o después de",
    filterOperatorBefore: "Antes de",
    filterOperatorOnOrBefore: "En o antes de",
    filterOperatorIsEmpty: "Está vacío",
    filterOperatorIsNotEmpty: "No está vacío",
    noResultsOverlayLabel: "Sin resultados",
    errorOverlayDefaultLabel: "Ha ocurrido un error.",
    loadingOverlayLabel: "Cargando...",
    filterPanelInputLabel: "Valor",
    filterPanelColumns: "Columnas",
    filterPanelOperators: "Operadores",
    filterPanelAddFilter: "Agregar filtro",
    filterPanelDeleteIconLabel: "Eliminar",
    filterPanelLogicOperator: "Operador lógico",
    filterPanelOperatorAnd: "Y",
    filterPanelOperatorOr: "O",
    toolbarExport: "Exportar",
    toolbarExportLabel: "Exportar",
    toolbarExportCSV: "Descargar como CSV",
    toolbarExportPrint: "Imprimir",
    toolbarQuickFilterPlaceholder: "Buscar…",
    toolbarQuickFilterLabel: "Filtro rápido",
    toolbarQuickFilterDeleteIconLabel: "Limpiar",
    MuiTablePagination: {
      labelDisplayedRows: ({ from, to, count }) =>
        `${from}–${to} de ${count !== -1 ? count : `más de ${to}`}`,
      labelRowsPerPage: "Filas por página",
      firstAriaLabel: "Primera página",
      previousAriaLabel: "Página anterior",
      nextAriaLabel: "Página siguiente",
      lastAriaLabel: "Última página",
    },
  };

  return (
    <>
      <Box sx={{ height: 400, width: "100%" }}>
        <p className="text-base text-left mb-6 font-semibold">
          Lista de Documentos
        </p>

        <DataGrid
          rows={documentos}
          columns={columns}
          localeText={spanishLocale}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5]}
          //checkboxSelection
          disableRowSelectionOnClick
        />
      </Box>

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

      {/* Anexar otro documento */}
      <Modal open={openAnexar} onClose={handleCloseAnexar}>
        <Box sx={style}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Anexar documento</Typography>
            <IconButton onClick={handleCloseAnexar}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box mt={2} height="90%">
            <AnexarDocumento selectedDoc={selectedDoc} />
          </Box>
        </Box>
      </Modal>

      {/* Diálogo de confirmación de eliminación */}
      <Fragment>
        <Dialog
          open={openDialogo}
          onClose={handleClose}
          PaperComponent={PaperComponent}
          aria-labelledby="draggable-dialog-title"
        >
          <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
            Eliminar {selectedDoc?.titulo}
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              ¿Estás seguro de que deseas eliminar el documento{" "}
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
    </>
  );
};

export default BuscarPuntoCuenta;
