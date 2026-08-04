const express = require('express');
const router = express.Router();
const productos = require('../data/productos');

// GET /api/productos -> todos los productos (permite filtrar por categoria)
router.get('/', (req, res) => {
  const { categoria } = req.query;

  if (categoria) {
    const filtrados = productos.filter(p => p.categoria === categoria);
    return res.json(filtrados);
  }

  res.json(productos);
});

// GET /api/productos/destacados -> productos para el carrusel
router.get('/destacados', (req, res) => {
  const destacados = productos.filter(p => p.destacado);
  res.json(destacados);
});

// GET /api/productos/:id -> un producto puntual
router.get('/:id', (req, res) => {
  const producto = productos.find(p => p.id === parseInt(req.params.id));

  if (!producto) {
    return res.status(404).json({ mensaje: 'Producto no encontrado' });
  }

  res.json(producto);
});

module.exports = router;
