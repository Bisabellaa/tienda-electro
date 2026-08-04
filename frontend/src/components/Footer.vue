<!-- Footer.vue -->
<template>
  <footer id="footer" class="footer">
    <div class="footer__contenido">
      <div>
        <h3>TecnoStore</h3>
        <p>Tu tienda de confianza en productos electronicos.</p>
      </div>
      <div>
        <h4>Contacto</h4>
        <p>Email: contacto@tecnostore.com</p>
        <p>Telefono: (011) 4000-0000</p>
      </div>
      <div>
        <h4>Seguinos</h4>
        <p>Instagram · Facebook · Twitter</p>
      </div>
    </div>
    <p class="footer__copy">&copy; 2026 TecnoStore. Todos los derechos reservados.</p>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
};
</script>

<style scoped>
.footer {
  background: #12121e;
  color: #ddd;
  margin-top: 3rem;
  padding: 2rem 1rem 1rem;
}

.footer__contenido {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.footer__contenido h3,
.footer__contenido h4 {
  color: white;
  margin-bottom: 0.5rem;
}

.footer__copy {
  text-align: center;
  margin-top: 1.5rem;
  font-size: 0.85rem;
  color: #999;
}

@media (max-width: 768px) {
  .footer__contenido {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
