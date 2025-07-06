import * as React from "react";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

export default function Copyright(props) {
  return (
    <Typography
      variant="body2"
      align="center"
      {...props}
      sx={[
        {
          color: "text.secondary",
        },
        ...(Array.isArray(props.sx) ? props.sx : [props.sx]),
      ]}
    >
      {/* {'Copyright © '} */}
      <p className="text-xs pt-10">
        GCIA. General de Tecnología de la Información y Comunicaciones <br />{" "}
        GCIA. de Desarrollo de Proyectos Tecnologicos
      </p>
      <Link color="inherit" href="https://cuspal.gob.ve/">
        Cuspal {new Date().getFullYear()}
      </Link>
    </Typography>
  );
}
