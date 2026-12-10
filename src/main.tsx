import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/index.css";

const container = document.getElementById("root");
if (!container) {
    throw new Error("Root element #root not found");
}

// createRoot replaces the static SEO snapshot that the build injected into #root.
createRoot(container).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
