<script setup lang="ts">
defineProps<{
  color: string;
  backgroundColor: string;
}>();
</script>

<template>
  <a
    class="ticket-button"
    href=""
    target="_blank"
  >
    <span>Tickets sichern</span>
    <Icon name="material-symbols:arrow-outward" />
  </a>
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
}
</style>
