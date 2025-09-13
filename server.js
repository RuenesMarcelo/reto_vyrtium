const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const clientesRoutes = require('./routes/clientes');
const Cliente = require('./models/clientes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/clientes', clientesRoutes);

mongoose.connect('mongodb://localhost:27017/clientesdb')
  .then(async () => {
    console.log('Conectado a MongoDB');

    // Insertar clientes iniciales si no hay ninguno
    const count = await Cliente.countDocuments();
    if (count === 0) {
      await Cliente.insertMany([
        {
          nombre: 'Juan',
          apellido: 'Pérez',
          emails: ['juan.perez@gmail.com'],
          direcciones: ['Cra 10 #20-30, Ibagué'],
          categoria: { id: 101, nivel: 'Premium' }
        },
        {
          nombre: 'Ana',
          apellido: 'Gómez',
          emails: ['ana.gomez@gmail.com', 'ana@empresa.com'],
          direcciones: ['Av. Central 45, Bogotá'],
          categoria: { id: 102, nivel: 'Estándar' }
        },
        {
          nombre: 'Carlos',
          apellido: 'Ramírez',
          emails: ['carlos.ramirez@hotmail.com'],
          direcciones: ['Calle 50 #15-20, Medellín'],
          categoria: { id: 103, nivel: 'Básico' }
        }
      ]);
      console.log('Clientes iniciales insertados');
    }

    app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));
  })
  .catch(err => console.error('Error de conexión:', err));