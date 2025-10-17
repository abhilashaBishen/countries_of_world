import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import CountryContextComponent from "./context/CountryContextComponent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CountryContextComponent>
        <App />
      </CountryContextComponent>
    </BrowserRouter>
  </StrictMode>
);
