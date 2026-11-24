<template>
  <section class="sponsors container">
    <div class="text-center">
      <h2 class="sponsors-heading m-0">Unsere Sponsoren</h2>
      <p class="sponsors-subheading">Vielen Dank für eure Unterstützung unseres studentischen Projektes.</p>
    </div>
    <div class="sponsor-list">
      <SponsorCard
        name="Sponsor 01"
        text="Theater der Jungen Welt"
      />
      <SponsorCard
        name="Sponsor 02"
        text="Fakultät Informatik und Medien der HTWK Leipzig"
      />
      <SponsorCard
        name="Sponsor 03"
        text="Platz für Logo & Namen"
      />
      <SponsorCard
        name="Sponsor 04"
        text="Platz für Logo & Namen"
      />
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
  margin-block: 0.5rem 3rem;
}

.sponsor-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}
</style>
