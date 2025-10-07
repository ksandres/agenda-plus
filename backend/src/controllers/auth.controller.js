import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";
import User from "../models/Usuario.js";
import DevToken from "../models/DevToken.js";

export const usarDevToken = async (req, res) => {
  const { token } = req.body;

  const devToken = await DevToken.findOne({ token, isDev: true, activo: true});

  if(!devToken){
    return res.status(401).json({ error: "Token de desarrollo no válido" });
  }
  return res.json({
    token: devToken.token,
    devMode: true,
    user: {id: "dev", nombre: "Dev Mode", email: "dev@local" }
  });
};

const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" } // token de acceso válido por 1 hora
  );

  const refreshToken = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" } // refresh token válido por 7 días
  );

  return { accessToken, refreshToken };
};

// 📌 Registro de usuario
export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { nombre, email, password } = req.body;

  try {
    let existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ error: "El email ya está registrado" });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = new User({ nombre, email, password: hashed });
    await user.save();

    const { accessToken, refreshToken } = generateTokens(user);

    res.status(201).json({
      token: accessToken,
      refreshToken,
      user: { id: user._id, nombre: user.nombre, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: "Error en el servidor", details: err.message });
  }
};



// 📌 Login de usuario
export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Credenciales inválidas" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Credenciales inválidas" });

    const { accessToken, refreshToken } = generateTokens(user);

    res.json({
      token: accessToken,
      refreshToken,
      user: { id: user._id, nombre: user.nombre, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: "Error en el servidor", details: err.message });
  }
};

// 📌 Refresh token
export const refreshToken = (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: "No se proporcionó refresh token" });

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = { id: decoded.id, email: decoded.email };
    const newAccessToken = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({ token: newAccessToken });
  } catch (err) {
    res.status(401).json({ error: "Refresh token no válido o expirado" });
  }
};

