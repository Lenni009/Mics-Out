<template>
  <footer class="footer container">
    <div class="footer-left"></div>
    <div class="footer-center">
      <NuxtLink to="/imprint">Impressum</NuxtLink>
      <span>|</span>
      <NuxtLink to="/privacy">Datenschutz</NuxtLink>
    </div>
    <div class="footer-right"></div>
  </footer>
</template>

<style scoped>
.footer {
  margin-block: 3rem 2rem;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}
</style>
