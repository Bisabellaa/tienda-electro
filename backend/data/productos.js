// Simula una base de datos de productos.
// En un proyecto real esto vendria de MongoDB, MySQL, etc.

const productos = [
  {
    id: 1,
    nombre: 'ASUS Zenbook XPS Ultra 15',
    categoria: 'laptops',
    precio: 850000,
    imagen: '/images/notebook.jpg',
    destacado: true
  },
  {
    id: 2,
    nombre: 'ROG Strix Gaming',
    categoria: 'laptops',
    precio: 720000,
    imagen: '/images/laptops_gaming.jpg',
    destacado: false
  },
  {
    id: 3,
    nombre: 'Iphone 13 PRO',
    categoria: 'celulares',
    precio: 450000,
    imagen: '/images/iphone2.jpg',
    destacado: true
  },
  {
    id: 4,
    nombre: 'Samsung S23 ultra',
    categoria: 'celulares',
    precio: 210000,
    imagen: '/images/samsung.jpg',
    destacado: false
  },
  {
    id: 5,
    nombre: 'Auriculares Inalambricos',
    categoria: 'accesorios',
    precio: 45000,
    imagen: '/images/auriculares.jpg',
    destacado: true
  },
  {
    id: 6,
    nombre: 'Mouse Gamer RGB',
    categoria: 'accesorios',
    precio: 28000,
    imagen: '/images/mouse.jpg',
    destacado: false
  }
];

module.exports = productos;
