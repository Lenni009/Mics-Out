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
    <NuxtLink
      class="floating-box"
      href="/stream"
    >
      <Icon
        class="icon"
        name="bi-youtube"
      />
      <div class="uppercase">
        <p class="cta m-0">Zum Stream</p>
        <p class="m-0">Mic's Out - Die letzte Show</p>
      </div>
    </NuxtLink>
  </CorkBackground>
</template>

<style scoped>
.hero-wrapper {
  display: flex;
  position: relative;
  flex-direction: column;
  gap: 0.25rem;
  justify-content: center;

  .hero-img {
    margin-inline: auto;
    max-width: 100%;
    object-fit: contain;
    max-height: 80svb;
    min-height: 35svb;
  }

  .floating-box {
    --rotation: 3deg;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    position: absolute;
    bottom: 2rem;
    right: 30%;
    padding: 1rem 1.5rem;
    background: var(--accent-color);
    rotate: var(--rotation);
    text-decoration: none;
    color: var(--dark-color);
    transition:
      scale var(--transition-duration),
      rotate var(--transition-duration);

    &:hover {
      scale: 110%;
      rotate: calc(var(--rotation) + 1deg);
    }

    .icon {
      font-size: 2.5rem;
    }

    .cta {
      font-weight: 550;
      font-size: 1.5rem;
    }
  }
}
</style>
