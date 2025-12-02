import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const authMiddleware = (req, res, next) => {
  try {
    // Obtener el token del header Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        error: 'No autorizado',
        message: 'Token no proporcionado',
        status: 401
      });
    }

    // Verificar formato Bearer token
    const parts = authHeader.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        error: 'No autorizado',
        message: 'Formato de token inválido. Use: Bearer <token>',
        status: 401
      });
    }

    const token = parts[1];

    // Verificar y decodificar el token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          error: 'Acceso prohibido',
          message: 'Token inválido o expirado',
          status: 403
        });
      }

      // Agregar información del usuario al request
      req.user = decoded;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'Error al verificar el token',
      status: 500
    });
  }
};