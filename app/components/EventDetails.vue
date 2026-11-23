<template>
  <section class="event-details-wrapper striped">
    <div class="event-details container">
      <p>21. Januar 2027</p>
      <p>20 Uhr</p>
      <p>Theater der Jungen Welt & Online</p>
    </div>
  </section>
</template>

<style scoped>
.event-details-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 5rem;

  .event-details {
    display: flex;
    justify-content: space-between;
    background-color: var(--accent-color);
    padding-inline: 2rem;
    width: 100%;
    font-weight: bold;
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
