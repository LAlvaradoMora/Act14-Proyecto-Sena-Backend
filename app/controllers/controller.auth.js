import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { verifyPassword } from '../utils/password.js';

const SECRET = process.env.JWT_SECRET || 'mi_clave_secreta_super_segura';

export const login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    // Validar que lleguen ambos datos
    if (!correo || !contrasena) {
      return res.status(400).json({ 
        error: 'Correo y contraseña son obligatorios' 
      });
    }

    // Buscar usuario en BD
    const [rows] = await pool.query(
      'SELECT * FROM usuario WHERE correo = ?', 
      [correo]
    );

    // Si no existe el usuario
    if (rows.length === 0) {
      return res.status(401).json({ 
        error: 'Credenciales incorrectas' 
      });
    }

    const usuario = rows[0];

    // Verificar contraseña
    const passwordValida = verifyPassword(contrasena, usuario.contrasena);

    if (!passwordValida) {
      return res.status(401).json({ 
        error: 'Credenciales incorrectas' 
      });
    }

    // Generar JWT
    const token = jwt.sign(
      {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      },
      SECRET,
      { expiresIn: '2h' }
    );

    // Respuesta exitosa
    res.json({
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
