import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import usuarioRoutes from "./routes/usuario.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config(); // lee .env

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/auth", authRoutes);

// Endpoint simple
app.get("/", (req, res) => {
  res.json({ message: "Hola desde Agenda+ Backend 🚀" });
});

// Healthcheck
app.get("/health", (req, res) => {
  const state = (mongoose.connection.readyState === 1);
  res.json({ api: "ok", db_connected: state });
});

// Conexión a MongoDB y arranque del server
const PORT = process.env.PORT;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Backend escuchando en http://localhost:${PORT}`);
  });
});

export default app;