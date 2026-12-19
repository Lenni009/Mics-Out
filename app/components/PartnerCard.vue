<script setup lang="ts">
defineProps<{
  name: string;
  image?: string;
}>();
</script>

<template>
  <article class="partner-card text-center">
    <h3 class="m-0">{{ name }}</h3>
    <img
      v-if="image"
      :alt="`${name} Logo`"
      :src="image"
      class="partner-logo"
    />
  </article>
</template>

<style scoped>
.partner-card {
  background-color: var(--light-color-hover);
  padding: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  .partner-logo {
    max-width: 200px;
    width: 100%;
    margin-block: auto;
  }
}
</style>
