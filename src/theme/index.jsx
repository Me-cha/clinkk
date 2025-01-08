import { createTheme } from "@mui/material/styles";

const clinikkTheme = createTheme({
  palette: {
    primary: {
      main: "#673ab7",
      light: "#9575cd",
      dark: "#512da8",
    },
    secondary: {
      main: "#f50057",
      light: "#f73378",
      dark: "#ab003c",
    },
    background: {
      default: "#f9fafb",
      paper: "#ffffff",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
    },
    info: {
      main: "#29b6f6",
    },
    error: {
      main: "#ff1744",
    },
    grey: {
      // Additional grey color for borders, etc.
      100: "#f9fafb",
      300: "#e0e0e0",
    },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "3rem",
    },
    h2: {
      fontWeight: 600,
      fontSize: "2.5rem",
    },
    h3: {
      fontWeight: 500,
      fontSize: "1.8rem",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none", // Remove uppercase transformation from buttons
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          fontWeight: 500, // Make button text semi-bold
          padding: "10px 20px", // Adjust padding
        },
        containedPrimary: {
          backgroundColor: "#673ab7",
          color: "#fff",
          "&:hover": {
            backgroundColor: "#512da8",
          },
        },
        outlined: {
          // Example of styling outlined buttons
          border: `1px solid #673ab7`,
          color: "#673ab7",
          "&:hover": {
            border: `1px solid #512da8`,
            backgroundColor: "rgba(103, 58, 183, 0.1)",
            color: "#512da8",
            borderColor: "#512da8",
          },
        },
        text: {
          color: "#673ab7",
          "&:hover": {
            backgroundColor: "rgba(103, 58, 183, 0.1)",
            color: "#512da8",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
          borderRadius: "12px",
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff",
          color: "#000",
          boxShadow: "none", // Remove default box-shadow
        },
      },
    },
    MuiTextField: {
      // Basic TextField style
      styleOverrides: {
        root: {
          border: `1px solid #e0e0e0`, // Light grey border using the palette.grey.300
          borderRadius: "4px",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#673ab7",
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontSize: "16px",
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          height: "45px",
        },
      },
    },
  },
});

export default clinikkTheme;
