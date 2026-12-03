<script setup lang="ts">
defineProps<{
  name: string;
  image?: string;
  text: string;
}>();
</script>

<template>
  <article class="partner-card text-center">
    <h3 class="m-0">{{ name }}</h3>
    <img
      v-if="image"
      :alt="`${name} Logo`"
      :src="image"
    />
    <p class="m-0">{{ text }}</p>
  </article>
</template>

<style scoped>
.partner-card {
  background-color: var(--light-color-hover);
  padding: 1rem;
  flex: 1;
}
</style>
