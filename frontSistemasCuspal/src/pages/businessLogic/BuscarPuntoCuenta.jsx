import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import FileUploaded from "../../assets/LottieFiles/Animation - 1751744696926.json";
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
    headerName: "Tipo",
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
    width: 300,
  },
  {
    field: "ubicacion",
    headerName: "Documento",
    sortable: false,
    width: 300,
    renderCell: (params) => {
      const fileUrl = params.value;
      const fileName = fileUrl.split("/").pop(); // Extrae el nombre del archivo
      const downloadUrl = `${
        import.meta.env.REACT_APP_URL_API_LOCAL
      }descargar/${fileName}`;

      return (
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={fileName} // Fuerza el nombre del archivo
        >
          <div className="flex flex-row gap-2 justify-center items-center">
            <Lottie
              animationData={FileUploaded}
              loop={true}
              style={{ width: "15%", height: "15%" }}
            />
            <p className="text-xs font-extralight text-green-500">Descargar</p>
          </div>
        </a>
      );
    },
  },
];

const BuscarPuntoCuenta = () => {
  const navigate = useNavigate();
  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [documentos, setDocumentos] = useState([]);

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
  );
};

export default BuscarPuntoCuenta;
