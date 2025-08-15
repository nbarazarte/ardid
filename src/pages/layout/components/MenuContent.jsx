import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SaveIcon from "@mui/icons-material/Save";
import PlagiarismIcon from "@mui/icons-material/Plagiarism";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import SchoolIcon from "@mui/icons-material/School";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import { useNavigate } from "react-router-dom";
import { useTour } from "@reactour/tour";

const mainListItems = [
  {
    text: "Inicio",
    icon: <HomeRoundedIcon />,
    //ruta: `/${import.meta.env.REACT_APP_PREFIJO}/inicio`,
    ruta: `/inicio`,
  },
  {
    text: "Archivar",
    icon: <SaveIcon />,
    //ruta: `/${import.meta.env.REACT_APP_PREFIJO}/guardar`,
    ruta: `/guardar`,
  },
  {
    text: "Buscar",
    icon: <PlagiarismIcon />,
    //ruta: `/${import.meta.env.REACT_APP_PREFIJO}/buscar`,
    ruta: `/buscar`,
  },
  { text: "Tutorial", icon: <SchoolIcon />, ruta: "/tutorial" }, //Esta ruta no existe, solo la puse para seguir la lógica
];

export default function MenuContent() {
  const navigate = useNavigate();
  const { setIsOpen } = useTour();
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              onClick={() =>
                item.ruta == "/tutorial"
                  ? setIsOpen(true)
                  : (window.location.href = item.ruta)
              }
            >
              {/* () => navigate(item.ruta) */}
              {/* selected={index === 0} */}
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
