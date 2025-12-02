import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import connectDB from './src/config/database.js'; // <-- AGREGAR ESTA LÍNEA

// Configurar variables de entorno
dotenv.config();

// Conectar a MongoDB Atlas
connectDB(); // <-- AGREGAR ESTA LÍNEA

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rutas
app.use('/auth', authRoutes);
app.use('/api/products', productsRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    message: 'API REST - Proyecto Final (MongoDB)',
    version: '1.0.0',
    endpoints: {
      auth: '/auth/login',
      products: '/api/products'
    }
  });
});

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `La ruta ${req.method} ${req.url} no existe`,
    status: 404
  });
});

// Middleware de manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';
  
  res.status(status).json({
    error: true,
    status,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Documentación disponible en http://localhost:${PORT}/`);
});