import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Do kodu strony trafiają tylko zmienne NEXT_PUBLIC_ (tak nazywa je integracja Supabase w Vercelu).
  // Tajne zmienne tej integracji, np. SUPABASE_SERVICE_ROLE_KEY, nie mają tego przedrostka i nigdy tam nie trafią.
  envPrefix: "NEXT_PUBLIC_",
  test: {
    include: ["src/**/*.test.ts"],
  },
});
