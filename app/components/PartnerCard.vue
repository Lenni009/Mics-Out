<script setup lang="ts">
defineProps<{
  name: string;
  image?: string;
  link?: string;
}>();
</script>

<template>
  <article class="partner-card text-center">
    <h3 class="m-0">{{ name }}</h3>
    <NuxtLink
      v-if="image"
      :to="link"
      target="_blank"
      class="logo-wrapper"
      external
    >
      <img
        :alt="`${name} Logo`"
        :src="image"
        class="partner-logo"
        loading="lazy"
      />
    </NuxtLink>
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

  .logo-wrapper {
    display: flex;
    margin-block: auto;

    .partner-logo {
      max-width: 200px;
      max-height: 100px;
      width: 100%;
    }
  }
}
</style>
