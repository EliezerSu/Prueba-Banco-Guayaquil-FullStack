import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { logError } from "./utils/logger.js";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

window.addEventListener("unhandledrejection", (e) =>
  logError("Error no controlado", e.reason),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
