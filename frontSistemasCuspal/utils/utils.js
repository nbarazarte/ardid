import axios from "axios";

const handleLogout = async (navigate) => {
  
  const userId = localStorage.getItem('userId');
    const direccion = import.meta.env.REACT_APP_URL_API_BOTON_LOCAL;
    const url = direccion;
    const tokenApi = import.meta.env.REACT_APP_TOKEN;
    const headers = { Authorization: `Bearer ${tokenApi}` };

  try {
    const response = await axios.post(
      `${url}logout`,
      { userId },
      { headers }
    );

    localStorage.clear();
  } catch (err) {
    console.log("Error en el inicio de sesión");
  }

  navigate("/");
};

export { handleLogout };
