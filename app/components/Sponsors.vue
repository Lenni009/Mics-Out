<template>
  <section class="sponsors">
    <div class="text-center">
      <h2 class="sponsors-heading m-0">Unsere Sponsoren</h2>
      <p class="sponsors-subheading">Vielen Dank für eure Unterstützung unseres studentischen Projektes.</p>
    </div>
    <div class="sponsor-list">
      <article>
        <h3>Sponsor 01</h3>
        <p>Theater der Jungen Welt</p>
      </article>
      <article>
        <h3>Sponsor 02</h3>
        <p>Fakultät Informatik und Medien der HTWK Leipzig</p>
      </article>
      <article>
        <h3>Sponsor 03</h3>
        <p>Platz für Logo & Namen</p>
      </article>
      <article>
        <h3>Sponsor 04</h3>
        <p>Platz für Logo & Namen</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.sponsors-heading {
  font-weight: var(--heading-weight);
  font-size: 3rem;
}

.sponsors-subheading {
  font-size: 1.5rem;
}

.sponsor-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
