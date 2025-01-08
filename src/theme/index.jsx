import { createTheme } from "@mui/material/styles";

const clinikkTheme = createTheme({
  palette: {
    primary: {
      main: "#000000",
      light: "#333333",
      dark: "#000000",
    },
    secondary: {
      main: "#E5007D",
      light: "#ff4081",
      dark: "#c51162",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    text: {
      primary: "#000000",
      secondary: "#666666",
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', 'Roboto', sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "2rem",
      lineHeight: 1.2,
      "@media (min-width:600px)": {
        fontSize: "3.5rem",
      },
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.75rem",
      lineHeight: 1.3,
      "@media (min-width:600px)": {
        fontSize: "2.5rem",
      },
    },
    h3: {
      fontWeight: 500,
      fontSize: "1.5rem",
      lineHeight: 1.4,
      "@media (min-width:600px)": {
        fontSize: "1.8rem",
      },
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
      fontSize: "1rem",
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          padding: "16px",
          "@media (min-width:600px)": {
            padding: "24px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "100px",
          padding: "12px 24px",
          width: "100%",
          "@media (min-width:600px)": {
            width: "auto",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.08)",
        },
      },
    },
  },
});

export default clinikkTheme;
