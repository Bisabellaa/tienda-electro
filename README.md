# TecnoStore - Mockup de Tienda de Productos Electronicos

Proyecto final para la Tecnicatura en Desarrollo de Aplicaciones Web.
Frontend en **Vue.js 3** (con Vite) y backend en **Node.js + Express**.

## Estructura del proyecto

```
tienda-electronicos/
├── frontend/              # Aplicacion Vue.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.vue
│   │   │   ├── Carrusel.vue
│   │   │   ├── Categorias.vue
│   │   │   └── Footer.vue
│   │   ├── assets/estilos.css
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                # Servidor Node.js con Express
│   ├── data/productos.js   # "Base de datos" simulada
│   ├── routes/productos.js # Rutas de la API
│   ├── server.js
│   └── package.json
└── README.md
```

## Como ejecutar el proyecto

### 1. Backend

```bash
cd backend
npm install
npm start
```

El servidor queda corriendo en `http://localhost:3000`.
Endpoints disponibles:
- `GET /api/productos` -> todos los productos
- `GET /api/productos?categoria=laptops` -> filtrado por categoria
- `GET /api/productos/destacados` -> productos para el carrusel
- `GET /api/productos/:id` -> un producto puntual

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Esto levanta la app en `http://localhost:5173`. El `vite.config.js`
ya tiene configurado un proxy para que las llamadas a `/api` se
redirijan automaticamente al backend en el puerto 3000.
## Secciones incluidas

1. **Header**: nombre de la tienda (TecnoStore) y navegacion.
2. **Carrusel**: productos destacados, se auto-reproduce cada 3
   segundos y tambien se puede navegar con flechas o puntos.
3. **Categorias**: grilla de productos con filtro por categoria
   (laptops, celulares, accesorios).
4. **Footer**: informacion de contacto y redes.

