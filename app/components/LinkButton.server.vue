<script setup lang="ts">
import type { NuxtLinkProps } from '#app';

const props = defineProps<
  NuxtLinkProps & {
    icon?: string;
    text: string;
    color: string;
    backgroundColor: string;
    hoverColor: string;
    hoverBackground: string;
  }
>();
</script>

<template>
  <NuxtLink
    v-bind="props"
    class="link-button base-btn text-bold"
  >
    <span>{{ text }}</span>
    <Icon
      v-if="icon"
      :name="icon"
      mode="svg"
    />
  </NuxtLink>
</template>

<style scoped>
.link-button {
  text-decoration: none;
  padding: 1rem;
  background-color: v-bind(backgroundColor);
  color: v-bind(color);
  display: flex;
  align-items: center;
  gap: 0.25rem;

  &:hover {
    background-color: v-bind(hoverBackground);
    color: v-bind(hoverColor);
  }
}
</style>
