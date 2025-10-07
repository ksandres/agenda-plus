import Usuario from "../models/Usuario.js";
import bcrypt from "bcrypt";

//registro de usuario
// export const register = async (req, res) => {
//   try {
//     const { nombre, email, password } = req.body;

//     // Validar datos
//     if (!nombre || !email || !password) {
//       return res.status(400).json({ error: "Todos los campos son obligatorios" });
//     }

//     // Verificar si ya existe el email
//     const existe = await Usuario.findOne({ email });
//     if (existe) {
//       return res.status(400).json({ error: "El email ya está registrado" });
//     }

//     // Encriptar password
//     const hashed = await bcrypt.hash(password, 10);

//     // Crear usuario
//     const nuevoUsuario = new Usuario({ nombre, email, password: hashed });
//     await nuevoUsuario.save();

//     res.status(201).json({
//       message: "Usuario registrado con éxito",
//       usuario: { nombre, email }
//     });
//   } catch (err) {
//     res.status(500).json({ error: "Error en el servidor", details: err.message });
//   }
// };

// Listar todos los usuarios
export const listAll = async (req, res) => {
  try {
    const usuarios = await Usuario.find();

    // 👇 Evitar cacheo en el navegador/proxy
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.set("Pragma", "no-cache");
    res.set("Expires", "0");

    res.json(usuarios);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};
// Obtener un usuario por ID
export const getById = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener usuario" });
  }
};
// Actualizar usuario
export const update = async (req, res) => {
  try {
    let { nombre, email, password } = req.body;

        if (password) {
      password = await bcrypt.hash(password, 10);
    }
    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      { nombre, email, password },
      { new: true }
    );
    if (!usuarioActualizado) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json(usuarioActualizado);
    
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};
// Eliminar usuario
export const deleteUsuario = async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id);
        if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
        res.json({ message: "Usuario eliminado con éxito" });
    } catch (err) {
        res.status(500).json({ error: "Error al eliminar usuario" });
    }
};
   