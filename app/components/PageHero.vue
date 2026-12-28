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
    <!-- TODO: reactivate when stream is set up -->
    <!-- <NuxtLink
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
    </NuxtLink> -->
  </CorkBackground>
</template>

<style scoped>
.hero-wrapper {
  display: flex;
  position: relative;
  flex-direction: column;
  gap: 0.25rem;
  justify-content: center;
  container-type: inline-size;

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
    gap: clamp(0.35rem, 1cqw, 0.75rem);

    position: absolute;
    bottom: clamp(1rem, 5%, 3rem);
    right: calc(clamp(40%, calc(50% - 5rem), 50%) - clamp(0rem, 35vw, 15rem));
    padding: clamp(0.5rem, 2cqw, 1rem) clamp(0.75rem, 3cqw, 1.5rem);
    max-width: min(90%, 28rem);
    background: var(--accent-color);
    rotate: var(--rotation);
    text-decoration: none;
    color: var(--dark-color);
    transition:
      scale var(--transition-duration),
      rotate var(--transition-duration);

    &:hover {
      scale: 1.05;
      rotate: calc(var(--rotation) + 1deg);
    }

    .icon {
      flex-shrink: 0;
      font-size: clamp(1.5rem, 4cqw, 2.5rem);
    }

    .cta {
      font-weight: 550;
      font-size: clamp(1rem, 2.5cqw, 1.5rem);
    }

    p {
      font-size: clamp(0.65rem, 1.5cqw, 1rem);
    }
  }
}

@media (max-width: 480px) {
  .hero-wrapper {
    .floating-box {
      right: 5%;
      bottom: 1.5rem;
      max-width: 90%;
    }
  }
}
</style>
