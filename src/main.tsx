import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Toaster } from "sonner";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      {/* Snackbar jak w Material 3: odwrócone kolory, nad dolną nawigacją na telefonie. */}
      <Toaster
        position="bottom-center"
        theme="system"
        mobileOffset={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 92px)" }}
        toastOptions={{
          style: {
            background: "var(--color-ink)",
            color: "var(--color-surface)",
            border: "none",
            borderRadius: "14px",
            fontFamily: "inherit",
            fontSize: "14px",
          },
        }}
      />
    </BrowserRouter>
  </StrictMode>,
);
