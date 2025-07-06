import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import SaveIcon from "@mui/icons-material/Save";
import PlagiarismIcon from "@mui/icons-material/Plagiarism";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { useNavigate } from "react-router-dom";

const mainListItems = [
  { text: "Inicio", icon: <HomeRoundedIcon />, ruta: "/inicio" },
  { text: "Guardar", icon: <SaveIcon />, ruta: "/guardar" },
  { text: "Buscar", icon: <PlagiarismIcon />, ruta: "/buscar" },
  { text: "Eliminar", icon: <DeleteForeverIcon />, ruta: "/eliminar" },
];

export default function MenuContent() {
  const navigate = useNavigate();
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <ListItemButton onClick={() => navigate(item.ruta)}>
              {/* () => (window.location.href = item.ruta) */}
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
