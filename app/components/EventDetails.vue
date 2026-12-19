<template>
  <section class="event-details-section striped">
    <div class="event-details-wrapper container">
      <div class="event-details text-center text-bold">
        <p>21. Januar 2027</p>
        <p>20 Uhr</p>
        <!-- TODO: reactivate when stream is set up -->
        <p>Theater der Jungen Welt<!-- & <NuxtLink to="/stream">Online</NuxtLink> --></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.event-details-section {
  display: flex;
  align-items: center;
  justify-content: center;

  .event-details-wrapper {
    width: 100%;
    padding-block: 1rem;

    .event-details {
      display: flex;
      justify-content: space-between;
      background-color: var(--accent-color);
      gap: 0.75rem;
      font-size: clamp(1rem, 2.5vw, 1.5rem);
      padding-inline: clamp(0.75rem, 3vw, 2rem);

      & > p {
        margin-block: 1rem;
      }
    }

    @media (max-width: 400px) {
      .event-details {
        flex-direction: column;
        gap: 0;
        font-size: 1.25rem;
        text-wrap: balance;

        & > p {
          margin-block: 0.25rem;
        }
      }
    }
  }
}

.striped {
  background: repeating-linear-gradient(
    -60deg,
    var(--dark-color) 0px,
    var(--dark-color) 15px,
    var(--accent-color) 15px,
    var(--accent-color) 30px
  );
}
</style>
