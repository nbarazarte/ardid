import { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import PreviewIcon from "@mui/icons-material/Preview";
import AddToPhotosIcon from "@mui/icons-material/AddToPhotos";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import Tooltip from "@mui/material/Tooltip";
import { Modal, Typography, IconButton, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VerModificarEliminarDocumento from "./VerModificarEliminarDocumento";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import AgregarAnexos from "./AgregarAnexos";

const BuscarPuntoCuenta = () => {
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };
  const [documentos, setDocumentos] = useState([]);
  const [filterModel, setFilterModel] = useState({ items: [] });
  const dataGridRef = useRef();
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [modo, setModo] = useState("");

  // Generar nombre de archivo con fecha y hora actual
  const getFileName = (ext) => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    const fecha = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(
      now.getDate()
    )}`;
    const hora = `${pad(now.getHours())}${pad(now.getMinutes())}`;
    return `ardid${fecha}${hora}.${ext}`;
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
    return `Archivador digital de documentos\n${fecha} ${hora}`;
  };

  // Filtrar los datos según el modelo de filtro
  const getFilteredRows = () => {
    if (!filterModel || !filterModel.items || filterModel.items.length === 0)
      return documentos;
    return documentos.filter((row) => {
      return filterModel.items.every((filter) => {
        if (!filter.value) return true;
        const value = row[filter.field]?.toString().toLowerCase();
        const filterValue = filter.value.toString().toLowerCase();
        switch (filter.operator) {
          case "contains":
            return value?.includes(filterValue);
          case "equals":
            return value === filterValue;
          case "startsWith":
            return value?.startsWith(filterValue);
          case "endsWith":
            return value?.endsWith(filterValue);
          default:
            return true;
        }
      });
    });
  };

  // Exportar a Excel
  const exportToExcel = () => {
    const filteredRows = getFilteredRows();
    // Agregar título y fecha/hora como primera fila
    const titulo = getTituloFechaHora();
    const datos = [[titulo], []];
    // Encabezados
    const columnsPDF = columns.filter(
      (col) => col.field !== "str_ruta_archivo"
    );
    datos.push(columnsPDF.map((col) => col.headerName));
    // Filas
    filteredRows.forEach((row) => {
      datos.push(columnsPDF.map((col) => row[col.field]));
    });
    const ws = XLSX.utils.aoa_to_sheet(datos);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Documentos");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, getFileName("xlsx"));
  };

  // Exportar a PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    // Título con fecha y hora
    const titulo = getTituloFechaHora();
    doc.setFontSize(14);
    doc.text(titulo, 15, 20);
    // Obtener datos filtrados
    const filteredRows = getFilteredRows();
    // Filtrar columnas visibles y sin acciones
    const columnsPDF = columns.filter(
      (col) => col.field !== "str_ruta_archivo"
    );
    // Encabezados
    const head = [columnsPDF.map((col) => col.headerName)];
    // Filas
    const body = filteredRows.map((row) =>
      columnsPDF.map((col) => row[col.field])
    );
    autoTable(doc, {
      head,
      body,
      startY: 28,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [22, 160, 133] },
      margin: { top: 20 },
    });
    doc.save(getFileName("pdf"));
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

  const [openAnexar, setOpenAnexar] = useState(false);
  const [openAnexar2, setOpenAnexar2] = useState(false);

  const columns = [
    {
      field: "correlativo",
      headerName: "Nº Sistema",
      width: 150,
      renderCell: (params) => {
        // Icono de archivo con color según tipo de documento
        const tipo = params.row.tipo;
        let color = "#757575"; // gris por defecto
        if (tipo && tipo.includes("Acta de Asamblea"))
          color = "#1976d2"; // azul
        else if (tipo && tipo.includes("Minuta")) color = "#388e3c"; // verde
        else if (tipo && tipo.includes("Oficio")) color = "#fbc02d"; // amarillo
        else if (tipo && tipo.includes("Memorandum")) color = "#d32f2f"; // rojo
        else if (tipo && tipo.includes("Punto de Cuenta")) color = "#7b1fa2"; // morado
        return (
          <div className="flex flex-row gap-2 items-center justify-center">
            <InsertDriveFileIcon style={{ color, fontSize: 28 }} />
            <span>{params.value}</span>
          </div>
        );
      },
    },
    {
      field: "correlativo_doc",
      headerName: "Nº Original",
      width: 200,
      editable: true,
    },
    {
      field: "tipo",
      headerName: "Tipo",
      width: 200,
      editable: true,
    },
    {
      field: "titulo",
      headerName: "Título",
      width: 200,
      editable: true,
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
      field: "total_archivos",
      headerName: "Archivos",
      sortable: false,
      width: 120,
    },
    {
      field: "total_anexos",
      headerName: "Anexos",
      sortable: false,
      width: 120,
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

                <Tooltip title="Modificar datos" arrow>
                  <button
                    onClick={() => handleOpenAnexar(params.row, "editar")}
                    className="text-orange-500 hover:underline"
                  >
                    <AddToPhotosIcon fontSize="small" />
                  </button>
                </Tooltip>

                <Tooltip title="Anexar archivos" arrow>
                  <button
                    onClick={() => handleOpenAnexar2(params.row)}
                    className="text-green-500 hover:underline"
                  >
                    <AddPhotoAlternateIcon fontSize="small" />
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

  const handleOpenAnexar2 = (doc) => {
    setSelectedDoc(doc);
    setOpenAnexar2(true);
  };

  const handleCloseAnexar2 = () => setOpenAnexar2(false);

  useEffect(() => {
    const fetchDocumentos = async () => {
      try {
        const documentosGuardados = await axios.get(`${url}documentos`, {
          headers,
        });

        console.log(documentosGuardados);

        setDocumentos(documentosGuardados.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDocumentos();
  }, [openAnexar, openAnexar2]);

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

        <Box sx={{ mb: 2, display: "flex", gap: 2 }}>
          <Button variant="contained" color="success" onClick={exportToExcel}>
            Exportar a Excel
          </Button>
          <Button variant="contained" color="primary" onClick={exportToPDF}>
            Exportar a PDF
          </Button>
        </Box>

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
          ref={dataGridRef}
          filterModel={filterModel}
          onFilterModelChange={setFilterModel}
        />
      </Box>

      {/* Ver, Modificar y Eliminar Documento */}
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
            <VerModificarEliminarDocumento
              selectedDoc={selectedDoc}
              modo={modo}
              handleCloseAnexar={handleCloseAnexar}
            />
          </Box>
        </Box>
      </Modal>

      {/* Anexos del Documento */}
      <Modal open={openAnexar2} onClose={handleCloseAnexar2}>
        <Box sx={style}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6">Datos anexos del documento</Typography>
            <IconButton onClick={handleCloseAnexar2}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box mt={2} height="90%">
            <AgregarAnexos
              selectedDoc={selectedDoc}
              handleCloseAnexar2={handleCloseAnexar2}
            />
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default BuscarPuntoCuenta;
