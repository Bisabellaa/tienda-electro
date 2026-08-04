const express = require('express');
const cors = require('cors');
const productosRouter = require('./routes/productos');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rutas de la API
app.use('/api/productos', productosRouter);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API de Tienda de Productos Electronicos funcionando correctamente');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
