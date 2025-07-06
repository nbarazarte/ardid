import * as React from "react";
import Typography from "@mui/material/Typography";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
function handleClick(event) {
  event.preventDefault();
  console.info("You clicked a breadcrumb.");
}

export default function BasicBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          <HomeRoundedIcon />
        </Link>
        <Typography className="text-green-600 text-base">
          {" "}
          {/* sx={{ color: 'text.primary' }} */}
          {/* {location.pathname.split("/")} */}
          <p className="text-lg font-extralight">
            {location.pathname
              .split("/")
              .filter(Boolean)
              .map(
                (segmento) =>
                  segmento.charAt(0).toUpperCase() +
                  segmento.slice(1).toLowerCase()
              )
              .join(" / ")}
          </p>
        </Typography>
      </Breadcrumbs>
    </div>
  );
}
