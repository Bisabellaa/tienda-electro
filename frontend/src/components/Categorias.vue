<!-- Categorias.vue -->
<template>
  <section id="categorias" class="categorias">
    <h2 class="categorias__titulo">Nuestras Categorias</h2>

    <div class="categorias__filtros">
      <button
        v-for="cat in categorias"
        :key="cat.valor"
        :class="['filtro', { activo: cat.valor === categoriaActiva }]"
        @click="filtrarPor(cat.valor)"
      >
        {{ cat.etiqueta }}
      </button>
    </div>

    <div class="categorias__grid">
      <div class="producto" v-for="producto in productosFiltrados" :key="producto.id">
        <img :src="producto.imagen" :alt="producto.nombre" />
        <h3>{{ producto.nombre }}</h3>
        <p>${{ producto.precio.toLocaleString('es-AR') }}</p>
      </div>
    </div>

    <p v-if="!productosFiltrados.length">No hay productos en esta categoria.</p>
  </section>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Categorias',
  data() {
    return {
      productos: [],
      categoriaActiva: 'todas',
      categorias: [
        { valor: 'todas', etiqueta: 'Todas' },
        { valor: 'laptops', etiqueta: 'Laptops' },
        { valor: 'celulares', etiqueta: 'Celulares' },
        { valor: 'accesorios', etiqueta: 'Accesorios' }
      ]
    };
  },
  computed: {
    productosFiltrados() {
      if (this.categoriaActiva === 'todas') return this.productos;
      return this.productos.filter(p => p.categoria === this.categoriaActiva);
    }
  },
  methods: {
    filtrarPor(categoria) {
      this.categoriaActiva = categoria;
    },
    async cargarProductos() {
      try {
        const respuesta = await axios.get('/api/productos');
        this.productos = respuesta.data;
      } catch (error) {
        console.error('Error al cargar productos:', error);
      }
    }
  },
  mounted() {
    this.cargarProductos();
  }
};
</script>

<style scoped>
.categorias {
  max-width: 1100px;
  margin: 3rem auto;
  padding: 0 1rem;
  text-align: center;
}

.categorias__filtros {
  margin-bottom: 2rem;
}

.filtro {
  background: white;
  border: 2px solid #1a1a2e;
  color: #1a1a2e;
  padding: 0.5rem 1.2rem;
  margin: 0 0.3rem;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
}

.filtro.activo,
.filtro:hover {
  background: #1a1a2e;
  color: white;
}

.categorias__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.producto {
  background: #f5f5f5;
  color: #12121e;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
}

.producto:hover {
  transform: translateY(-4px);
}

.producto img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.producto h3 {
  margin: 0.8rem 0.5rem 0.2rem;
  font-size: 1rem;
}

.producto p {
  margin: 0 0.5rem 1rem;
  color: #e94560;
  font-weight: bold;
}

@media (max-width: 768px) {
  .categorias__filtros {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  .filtro {
    margin: 0;
  }

  .categorias__grid {
    grid-template-columns: 1fr;
  }
}
</style>
