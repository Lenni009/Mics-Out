<script setup lang="ts">
import heroImg from '../assets/hero.webp';
</script>

<template>
  <CorkBackground class="hero-wrapper">
    <img
      :src="heroImg"
      class="hero-img"
      alt="Mic's Out Logo in der Mitte mit Bildunterschrift 'Die letzte Show'. Links unten ist ein Bild von einem Mikrofon auf dem Boden mit der Bildunterschrift 'Beweisstück 02 / Das Mikrofon'. Rechts ist ein Bild eines Sängers mit einer teilweise verdeckten Bildunterschrift. Der lesbare Teil ist 'die Bühne'."
    />
  </CorkBackground>
</template>

<style scoped>
.hero-wrapper {
  display: flex;
  height: 20rem;

  .hero-img {
    margin-inline: auto;
    max-width: 100%;
    object-fit: contain;
    max-height: 80svb;
    min-height: 35svb;
  }
}
</style>
