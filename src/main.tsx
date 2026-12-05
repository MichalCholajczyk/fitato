import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <p>Fitato – w budowie.</p>
    </main>
  </StrictMode>,
);
