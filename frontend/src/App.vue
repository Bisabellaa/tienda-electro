<!-- App.vue -->
<template>
  <div id="app-tienda">
    <Header />
    <Carrusel />
    <Categorias />
    <Footer />
  </div>
</template>

<script>
import Header from './components/Header.vue';
import Carrusel from './components/Carrusel.vue';
import Categorias from './components/Categorias.vue';
import Footer from './components/Footer.vue';

export default {
  name: 'App',
  components: {
    Header,
    Carrusel,
    Categorias,
    Footer
  }
};
</script>
