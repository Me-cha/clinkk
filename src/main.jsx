import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import { BrowserRouter } from "react-router-dom";
import { Lenis } from "@studio-freight/react-lenis";
import "./index.css";
import App from "./App.jsx";
import clinikkTheme from "./theme/index.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={clinikkTheme}>
      <BrowserRouter>
        <Lenis root>
          <App />
        </Lenis>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
