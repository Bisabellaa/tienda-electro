<!-- Header.vue -->
<template>
  <header class="header">
    <div class="header__contenido">
      <h1 class="header__logo">⚡ TecnoStore</h1>

      <nav class="header__nav" :class="{ 'header__nav--abierto': menuAbierto }">
        <a href="#carrusel" @click="menuAbierto = false">Destacados</a>
        <a href="#categorias" @click="menuAbierto = false">Categorias</a>
        <a href="#footer" @click="menuAbierto = false">Contacto</a>
      </nav>

      <button
        class="header__hamburguesa"
        :class="{ 'header__hamburguesa--activo': menuAbierto }"
        :aria-expanded="menuAbierto"
        aria-label="Abrir menu"
        @click="alternarMenu"
      >
        <span class="header__linea"></span>
        <span class="header__linea"></span>
        <span class="header__linea"></span>
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      menuAbierto: false
    };
  },
  methods: {
    alternarMenu() {
      this.menuAbierto = !this.menuAbierto;
    },
    cerrarMenuFuera(evento) {
      if (!this.$el.contains(evento.target)) {
        this.menuAbierto = false;
      }
    },
    cerrarConEscape(evento) {
      if (evento.key === 'Escape') {
        this.menuAbierto = false;
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.cerrarMenuFuera);
    document.addEventListener('keydown', this.cerrarConEscape);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.cerrarMenuFuera);
    document.removeEventListener('keydown', this.cerrarConEscape);
  }
};
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #12121e;
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.header__contenido {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.header__logo {
  margin: 0;
  font-size: 1.5rem;
}

.header__nav {
  display: flex;
  align-items: center;
}

.header__nav a {
  color: white;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: 500;
}

.header__nav a:hover {
  color: #e94560;
}

.header__hamburguesa {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.4rem;
  z-index: 1001;
}

.header__linea {
  display: block;
  width: 26px;
  height: 3px;
  margin: 5px 0;
  background: white;
  border-radius: 3px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

@media (max-width: 768px) {
  .header__hamburguesa {
    display: block;
  }

  .header__hamburguesa--activo .header__linea:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }

  .header__hamburguesa--activo .header__linea:nth-child(2) {
    opacity: 0;
  }

  .header__hamburguesa--activo .header__linea:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }

  .header__nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    background: #1a1a2e;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
    display: none;
  }

  .header__nav--abierto {
    display: flex;
  }

  .header__nav a {
    margin: 0;
    padding: 1rem 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .header__nav a:hover {
    background: rgba(233, 69, 96, 0.15);
  }
}
</style>
