import { AppBar, Toolbar, useTheme } from "@mui/material";
import ClinkkLogoWhite from "../assets/logos/ClinkkLogoWhite";

export default function Navbar() {
  const theme = useTheme();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{ bgcolor: "transparent", backdropFilter: "blur(10px)" }}
    >
      <Toolbar>
        <ClinkkLogoWhite fill={theme.palette.primary.main} />
      </Toolbar>
    </AppBar>
  );
}
