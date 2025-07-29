import { useState, useEffect, Fragment, useRef } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import Lottie from "lottie-react";
import FileUploadedActa from "../../assets/LottieFiles/Animation - 1751744696926.json";
import FileUploadedPunto from "../../assets/LottieFiles/Animation - 1751814764705.json";
import PreviewIcon from "@mui/icons-material/Preview";
import AddToPhotosIcon from "@mui/icons-material/AddToPhotos";
import Tooltip from "@mui/material/Tooltip";
import { Modal, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AnexarArchivo from "./AnexarArchivo";

const BuscarPuntoCuenta = () => {
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };
  const [documentos, setDocumentos] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [modo, setModo] = useState("");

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

  const [openAnexar, setOpenAnexar] = useState(false);

  const columns = [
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
      width: 260,
    },
    {
      field: "fecha_creacion",
      headerName: "Fecha de creación",
      sortable: false,
      width: 260,
    },
    {
      field: "str_ruta_archivo",
      headerName: "Acciones",
      sortable: false,
      width: 150,
      renderCell: (params) => {
        return (
          <div className="flex flex-col gap-1 items-center justify-center">
            <div className="flex flex-row gap-2 items-center justify-center mt-2">
              <div className="flex flex-row gap-2">
                <Tooltip title="Ver detalle" arrow>
                  <button
                    onClick={() => handleOpenAnexar(params.row, "ver")}
                    className="text-yellow-500 hover:underline"
                  >
                    <PreviewIcon fontSize="small" />
                  </button>
                </Tooltip>

                <Tooltip title="Anexar archivo" arrow>
                  <button
                    onClick={() => handleOpenAnexar(params.row, "editar")}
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

  const handleOpenAnexar = (doc, accion) => {
    setSelectedDoc(doc);
    setOpenAnexar(true);
    setModo(accion);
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
  }, [openAnexar]);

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
          Listado de documentos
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

      {/* Anexar otro documento */}
      <Modal open={openAnexar} onClose={handleCloseAnexar}>
        <Box sx={style}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Datos del documento</Typography>
            <IconButton onClick={handleCloseAnexar}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box mt={2} height="90%">
            <AnexarArchivo selectedDoc={selectedDoc} modo={modo} />
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default BuscarPuntoCuenta;
