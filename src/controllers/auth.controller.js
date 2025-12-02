import { authenticateUser } from '../services/auth.service.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar que se proporcionen credenciales
    if (!email || !password) {
      return res.status(400).json({
        error: 'Datos incompletos',
        message: 'Email y contraseña son requeridos',
        status: 400
      });
    }

    // Autenticar usuario
    const result = await authenticateUser(email, password);

    if (!result.success) {
      return res.status(401).json({
        error: 'Autenticación fallida',
        message: result.message,
        status: 401
      });
    }

    // Devolver token
    res.json({
      success: true,
      message: 'Autenticación exitosa',
      token: result.token,
      user: result.user
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: 'Error al procesar la autenticación',
      status: 500
    });
  }
};