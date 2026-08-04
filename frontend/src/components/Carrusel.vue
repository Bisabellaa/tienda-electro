<!-- Carrusel.vue imagen cada 3 segundos usando un setInterval y un índice current que da vueltas con el módulo-->
<template>
  <section id="carrusel" class="carousel">
    <h2 class="carousel__titulo">Productos Destacados</h2>

    <div class="carousel__contenedor" v-if="productos.length">
      <button class="carousel__flecha" @click="anterior">‹</button>

      <div class="carousel__slide">
        <img
          :src="productos[current].imagen"
          :alt="productos[current].nombre"
          class="carousel__imagen"
        />
        <div class="carousel__info">
          <h3>{{ productos[current].nombre }}</h3>
          <p>${{ productos[current].precio.toLocaleString('es-AR') }}</p>
        </div>
      </div>

      <button class="carousel__flecha" @click="siguiente">›</button>
    </div>

    <div class="carousel__puntos" v-if="productos.length">
      <span
        v-for="(img, index) in productos"
        :key="index"
        :class="['carousel__punto', { activo: index === current }]"
        @click="irA(index)"
      ></span>
    </div>

    <p v-if="!productos.length">Cargando productos destacados...</p>
  </section>
</template>

<script>
import axios from 'axios';

export default {
  name: 'Carrusel',
  data() {
    return {
      productos: [],
      current: 0,
      intervalo: null
    };
  },
  methods: {
    siguiente() {
      this.current = (this.current + 1) % this.productos.length;
    },
    anterior() {
      this.current =
        (this.current - 1 + this.productos.length) % this.productos.length;
    },
    irA(index) {
      this.current = index;
    },
    async cargarDestacados() {
      try {
        const respuesta = await axios.get('/api/productos/destacados');
        this.productos = respuesta.data;
      } catch (error) {
        console.error('Error al cargar productos destacados:', error);
      }
    }
  },
  async mounted() {
    await this.cargarDestacados();
    // Avanza el carrusel automaticamente cada 3 segundos
    this.intervalo = setInterval(() => {
      if (this.productos.length) this.siguiente();
    }, 3000);
  },
  beforeUnmount() {
    clearInterval(this.intervalo);
  }
};
</script>

<style scoped>
.carousel {
  max-width: 1000px;
  margin: 2rem auto;
  text-align: center;
  padding: 0 1rem;
}

.carousel__titulo {
  margin-bottom: 1.5rem;
}

.carousel__contenedor {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.carousel__slide {
  background:  #12121e;
  border-radius: 12px;
  overflow: hidden;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.carousel__imagen {
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
}

.carousel__info {
  padding: 1rem;
}

.carousel__flecha {
  background: #12121e;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.carousel__flecha:hover {
  background: #e94560;
}

.carousel__puntos {
  margin-top: 1rem;
}

.carousel__punto {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ccc;
  margin: 0 4px;
  cursor: pointer;
}

.carousel__punto.activo {
  background: #e94560;
}

@media (max-width: 768px) {
  .carousel__imagen {
    height: 250px;
  }

  .carousel__flecha {
    width: 32px;
    height: 32px;
    font-size: 1rem;
  }
}
</style>
