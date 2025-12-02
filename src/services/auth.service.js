import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// En producción, esto debería usar Firebase Auth o una base de datos
const VALID_USERS = [
  {
    id: '1',
    email: process.env.TEST_USER_EMAIL || 'admin@test.com',
    password: process.env.TEST_USER_PASSWORD || 'admin123',
    name: 'Administrador'
  }
];

export const authenticateUser = async (email, password) => {
  try {
    // Buscar usuario
    const user = VALID_USERS.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: 'Credenciales inválidas'
      };
    }

    // Generar token JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '24h'
      }
    );

    return {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  } catch (error) {
    console.error('Error en authenticateUser:', error);
    throw error;
  }
};