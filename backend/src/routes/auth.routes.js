import express from 'express';
import { register, login, refreshToken, usarDevToken } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken); // <-- Nueva ruta
router.post('/usar-dev-token', usarDevToken);

export default router;
