<script setup lang="ts">
import { partners } from '~/variables/partners';
</script>

<template>
  <section class="container">
    <div class="text-center">
      <h2 class="partners-heading m-0">Unsere Partner</h2>
      <p class="partners-subheading">Vielen Dank für eure Unterstützung unseres studentischen Projektes.</p>
    </div>
    <div class="partner-list">
      <PartnerCard
        v-for="{ name, link, image } in partners"
        :image
        :key="name"
        :link
        :name
      />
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
