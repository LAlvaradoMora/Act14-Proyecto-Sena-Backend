import { Router } from 'express';
import {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} from '../controllers/controller.usuario.js';
import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', verificarToken, listarUsuarios);
router.get('/:id', verificarToken, obtenerUsuario);
router.post('/', verificarToken, crearUsuario);
router.put('/:id', verificarToken, actualizarUsuario);
router.delete('/:id', verificarToken, eliminarUsuario);

export default router;