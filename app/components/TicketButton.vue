<script setup lang="ts">
defineProps<{
  color: string;
  backgroundColor: string;
  hoverColor: string;
  hoverBackground: string;
}>();
</script>

<template>
  <NuxtLink
    class="ticket-button"
    target="_blank"
    to="https://example.com"
    external
  >
    <span>Tickets</span>
    <Icon name="material-symbols:arrow-outward" />
  </NuxtLink>
</template>

<style scoped>
.ticket-button {
  font-weight: bold;
  text-decoration: none;
  padding: 1rem;
  background-color: v-bind(backgroundColor);
  color: v-bind(color);
  display: flex;
  align-items: center;
  gap: 0.25rem;
  transition:
    color var(--transition-duration),
    background-color var(--transition-duration);

  &:hover {
    background-color: v-bind(hoverBackground);
    color: v-bind(hoverColor);
  }
}
</style>
