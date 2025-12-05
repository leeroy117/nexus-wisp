// prisma.config.ts
import 'dotenv/config'
import { defineConfig } from 'prisma/config'
import { env } from "prisma/config";

// El comando 'npx prisma generate' debería buscar esta configuración.
// Asegúrate de que tu archivo .env esté cargado si lo necesitas aquí.
export default defineConfig({
  datasource: {
    url: env("DATABASE_URL") || ""
  }
})