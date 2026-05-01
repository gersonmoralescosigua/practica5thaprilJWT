
import expres from 'express';
import { login, register } from './auth/auth.controller.js';
import { currentUser } from './users/user.controller.js';
import { authMiddleware, adminMiddleware } from './middlewares/auth.middleware.js'; // <-- Importamos adminMiddleware

const router = expres.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/user', authMiddleware, currentUser);

// <-- Agregamos la ruta de admin
router.get("/administrador", authMiddleware, adminMiddleware, (req:any, res:any) => {
    res.send("Administrador");
});

export default router;