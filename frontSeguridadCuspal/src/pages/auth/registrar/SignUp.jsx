import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import MuiCard from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import AppTheme from "../../shared-theme/AppTheme";
import ColorModeSelect from "../../shared-theme/ColorModeSelect";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../../../components/Logo";
import TituloApp from "../../../components/TituloApp";
import ImagenFondo from "../../../assets/images/fondo-cuspal.jpeg";
import { useDispatch } from "react-redux";
import { setUsuarioId } from "../../../store/plantillaSlice";

import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: "auto",
  boxShadow:
    "hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px",
  [theme.breakpoints.up("sm")]: {
    width: "450px",
  },
  ...theme.applyStyles("dark", {
    boxShadow:
      "hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px",
  }),
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
  height: "calc((1 - var(--template-frame-height, 0)) * 100dvh)",
  minHeight: "100%",
  padding: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(4),
  },
  "&::before": {
    content: '""',
    display: "block",
    position: "absolute",
    zIndex: -1,
    inset: 0,
    backgroundImage:
      "radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))",
    backgroundRepeat: "no-repeat",
    ...theme.applyStyles("dark", {
      backgroundImage:
        "radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))",
    }),
  },
}));

function Registrar({
  props,
  emailError,
  emailErrorMessage,
  passwordError,
  passwordErrorMessage,
  nameError,
  nameErrorMessage,
  username,
  setUsername,
  email,
  setEmail,
  password,
  setPassword,
  validateInputs,
  handleSubmit,
}) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <ColorModeSelect sx={{ position: "fixed", top: "1rem", right: "1rem" }} />
      <SignUpContainer
        direction="column"
        justifyContent="space-between"
        className="pt-0"
      >
        <Card className="mt-0">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: "100%", fontSize: "clamp(1rem, 10vw, 1.15rem)" }}
          >
            Datos del Usuario
          </Typography>
          <Box
            component="form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <FormControl>
              <FormLabel htmlFor="name">Usuario</FormLabel>
              <TextField
                autoComplete="name"
                name="name"
                required
                fullWidth
                id="name"
                placeholder="usuario"
                error={nameError}
                helperText={nameErrorMessage}
                color={nameError ? "error" : "primary"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
              <TextField
                required
                fullWidth
                id="email"
                placeholder="usuario@email.com"
                name="email"
                autoComplete="email"
                variant="outlined"
                error={emailError}
                helperText={emailErrorMessage}
                color={emailError ? "error" : "primary"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Contraseña</FormLabel>
              <TextField
                required
                fullWidth
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="new-password"
                variant="outlined"
                error={passwordError}
                helperText={passwordErrorMessage}
                color={passwordError ? "error" : "primary"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormControl>

            <Button
              type="button"
              fullWidth
              variant="contained"
              onClick={() => {
                validateInputs() === true
                  ? handleSubmit()
                  : event.preventDefault();
              }}
            >
              Guardar Datos
            </Button>
          </Box>
        </Card>
      </SignUpContainer>
    </AppTheme>
  );
}

function Permisologia({
  props,
  emailError,
  emailErrorMessage,
  passwordError,
  passwordErrorMessage,
  nameError,
  nameErrorMessage,
  username,
  setUsername,
  email,
  setEmail,
  password,
  setPassword,
  validateInputs,
  handleSubmit,
}) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <ColorModeSelect sx={{ position: "fixed", top: "1rem", right: "1rem" }} />
      <SignUpContainer
        direction="column"
        justifyContent="space-between"
        className="pt-0"
      >
        <Card className="mt-0">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: "100%", fontSize: "clamp(1rem, 10vw, 1.15rem)" }}
          >
            Permisología del Usuario
          </Typography>
          <Box
            component="form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <FormControl>
              <FormLabel htmlFor="name">Usuario</FormLabel>
              <TextField
                autoComplete="name"
                name="name"
                required
                fullWidth
                id="name"
                placeholder="usuario"
                error={nameError}
                helperText={nameErrorMessage}
                color={nameError ? "error" : "primary"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
              <TextField
                required
                fullWidth
                id="email"
                placeholder="usuario@email.com"
                name="email"
                autoComplete="email"
                variant="outlined"
                error={emailError}
                helperText={emailErrorMessage}
                color={emailError ? "error" : "primary"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Contraseña</FormLabel>
              <TextField
                required
                fullWidth
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="new-password"
                variant="outlined"
                error={passwordError}
                helperText={passwordErrorMessage}
                color={passwordError ? "error" : "primary"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormControl>

            <Button
              type="button"
              fullWidth
              variant="contained"
              onClick={() => {
                validateInputs() === true
                  ? handleSubmit()
                  : event.preventDefault();
              }}
            >
              Guardar Datos
            </Button>
          </Box>
        </Card>
      </SignUpContainer>
    </AppTheme>
  );
}

export default function SignUp(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [emailError, setEmailError] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [nameError, setNameError] = useState(false);
  const [nameErrorMessage, setNameErrorMessage] = useState("");

  const direccion = import.meta.env.REACT_APP_URL_API_LOCAL;
  const url = direccion;
  const tokenApi = import.meta.env.REACT_APP_TOKEN;
  const headers = { Authorization: `Bearer ${tokenApi}` };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateInputs = () => {
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const name = document.getElementById("name");

    let isValid = true;

    if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
      setEmailError(true);
      setEmailErrorMessage("Dirección de correo electrónico inválida.");
      isValid = false;
    } else {
      setEmailError(false);
      setEmailErrorMessage("");
    }

    if (!password.value || password.value.length < 6) {
      setPasswordError(true);
      setPasswordErrorMessage(
        "La contraseña debe tener al menos 6 caracteres."
      );
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage("");
    }

    if (!name.value || name.value.length < 1) {
      setNameError(true);
      setNameErrorMessage("Usuario es requiredo.");
      isValid = false;
    } else {
      setNameError(false);
      setNameErrorMessage("");
    }

    return isValid;
  };

  const handleSubmit = async (event) => {
    try {
      const response = await axios.post(
        `${url}register`,
        { username, password, email },
        { headers }
      );
      setSuccess(
        `Registro exitoso.\nEl usuario <strong>${email}</strong> ha sido creado.`
      );
      setError("");
      dispatch(setUsuarioId(response.data.id));
    } catch (err) {
      setError("Error en el registro");
      setSuccess("");
    }
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen min-w-full"
      style={{
        backgroundImage: `url(${ImagenFondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        width: "100vw",
      }}
    >
      <Box sx={{ width: "100%" }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <div className="flex w-full items-center justify-start">
            <Logo modo="claro" />
          </div>
          <TituloApp colorTexto="text-white" />
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            centered
            textColor="inherit"
            indicatorColor="primary"
            sx={{
              "& .MuiTab-root": { color: '#bdbdbd' }, // gris para tabs inactivas
              "& .Mui-selected": { color: '#fff' }, // blanco para tab activa
              "& .MuiTabs-indicator": { backgroundColor: '#fff' }, // indicador blanco
            }}
          >
            <Tab label="Registar Usuario" {...a11yProps(0)} />
            <Tab label="Niveles de Acceso" {...a11yProps(1)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          {success && (
            <Alert
              icon={<CheckIcon fontSize="inherit" />}
              severity="success"
              className="max-w-xs mx-auto mb-3"
            >
              <span
                dangerouslySetInnerHTML={{
                  __html: success.replace(/\n/g, "<br/>"),
                }}
              />
            </Alert>
          )}

          <Registrar
            props={props}
            emailError={emailError}
            emailErrorMessage={emailErrorMessage}
            passwordError={passwordError}
            passwordErrorMessage={passwordErrorMessage}
            nameError={nameError}
            nameErrorMessage={nameErrorMessage}
            username={username}
            setUsername={setUsername}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            validateInputs={validateInputs}
            handleSubmit={handleSubmit}
          />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <Permisologia />
        </CustomTabPanel>
      </Box>
    </div>
  );
}
