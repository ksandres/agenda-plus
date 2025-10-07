import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {

 // 1. Leer el token del header
  const token = 
    req.header("Authorization")?.replace("Bearer ", "");
    req.header("x-access-token");


  console.log("Token recibido en middleware:", token);


  // 2. Validar que haya token
  if (!token) {
    return res.status(401).json({ error: "Acceso denegado. No hay token." });
  }

  // 3. Verificar si es el devToken
  if (token === process.env.DEV_TOKEN ) {
    req.user = { id: "dev", email: "dev@dev.com" };
    return next();
  }

  try {
    // 4. Verificar token JWT normal
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Guardar info del usuario en req.user
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expirado" });
    } else {
      return res.status(401).json({ error: "Token no válido" });
    }
  }
};
