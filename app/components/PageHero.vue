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
    <a
      class="floating-box"
      href="/stream"
    >
      <Icon name="bi-youtube" />
      <div>
        <p class="m-0">Zum Stream</p>
        <p class="m-0">Mic's Out - Die letzte Show</p>
      </div>
    </a>
  </CorkBackground>
</template>

<style scoped>
.hero-wrapper {
  display: flex;
  height: 20rem;

  position: relative;
  flex-direction: column;
  gap: 0.25rem;
  justify-content: center;
  background-color: blue;

  .hero-img {
    margin-inline: auto;
    max-width: 100%;
    object-fit: contain;
    max-height: 80svb;
    min-height: 35svb;
  }

  .floating-box {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    position: absolute;
    bottom: 2rem;
    right: 30%;
    padding: 1rem 1.5rem;
    background: var(--accent-color);
    rotate: 3deg;
  }
}
</style>
