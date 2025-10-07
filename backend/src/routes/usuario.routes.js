import { listAll, getById, update, deleteUsuario } from "../controllers/usuarios.controller.js";
import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
const router = express.Router();

//router.post("/register", register);
router.get("/", authMiddleware, listAll);
router.get("/:id", authMiddleware, getById);
router.put("/:id", authMiddleware, update);
router.delete("/:id", authMiddleware, deleteUsuario);

export default router;
