import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import { App } from "./app.tsx";
import { Obrigado } from "./obrigado.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/obrigado.html" element={<Obrigado />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
