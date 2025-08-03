const express = require('express');
const app = express();
const authRoutes = require('./routes/authRoutes');

// Middleware para leer JSON
app.use(express.json());

// Rutas de autenticación
app.use('/api/auth', authRoutes);

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});