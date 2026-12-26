<script setup lang="ts">
import fimLogo from '../assets/logo_fim.png';
import soleyLogo from '../assets/logo_soley.png';
import tdjwLogo from '../assets/logo_tdjw.png';
</script>

<template>
  <section class="container">
    <div class="text-center">
      <h2 class="partners-heading m-0">Unsere Partner</h2>
      <p class="partners-subheading">Vielen Dank für eure Unterstützung unseres studentischen Projektes.</p>
    </div>
    <div class="partner-list">
      <PartnerCard
        :image="tdjwLogo"
        link="https://www.theaterderjungenweltleipzig.de/"
        name="Theater der Jungen Welt"
      />
      <PartnerCard
        :image="fimLogo"
        name="Fakultät Informatik und Medien der HTWK Leipzig"
        link="https://fim.htwk-leipzig.de/"
      />
      <PartnerCard
      name="Sòley Catering"
      :image="soleyLogo"
      link="https://www.soleycatering.de/"
      />
      <!-- TODO: add partners when known -->
      <!-- <PartnerCard
        name="Partner 04"
        text="Platz für Logo & Namen"
      /> -->
    </div>
  </section>
</template>

<style scoped>
.partners-heading {
  font-weight: var(--heading-weight);
  font-size: 3rem;
  color: var(--primary-color);
}

.partners-subheading {
  font-size: 1.5rem;
  margin-block: 0.5rem 3rem;
}

.partner-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}
</style>
