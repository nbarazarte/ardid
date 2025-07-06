import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import FileUploaded from "../../assets/LottieFiles/Animation - 1751744696926.json";

import { Modal, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const BuscarPuntoCuenta = () => {
  const navigate = useNavigate();
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [documentos, setDocumentos] = useState([]);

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
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileType, setFileType] = useState("");

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "titulo",
      headerName: "Título",
      width: 300,
      editable: true,
    },
    {
      field: "tipo",
      headerName: "Tipo de Documento",
      width: 200,
      editable: true,
    },
    {
      field: "estatus",
      headerName: "Estatus del Documento",
      //type: "number",
      width: 200,
      editable: true,
    },
    {
      field: "descripcion",
      headerName: "Descripción del documento",
      sortable: false,
      width: 524,
    },
    {
      field: "ubicacion",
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
            <div className="flex flex-row gap-2 items-center justify-center">
              <Lottie
                animationData={FileUploaded}
                loop={true}
                style={{ width: "30px", height: "30px" }}
              />

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleOpen(previewUrl)}
                  className="flex flex-row gap-2 items-center text-blue-500 hover:underline"
                >
                  <span className="text-xs font-light">Visualizar</span>
                </button>
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={fileName}
                  className="flex flex-row gap-2 items-center text-green-600 hover:underline"
                >
                  <span className="text-xs font-light">Descargar</span>
                </a>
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

  return (
    <>
      <Box sx={{ height: 400, width: "100%" }}>
        <p className="text-base text-left mb-6 font-semibold">
          Lista de Documentos
        </p>

        <DataGrid
          rows={documentos}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5]}
          checkboxSelection
          disableRowSelectionOnClick
        />
      </Box>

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

export default BuscarPuntoCuenta;
