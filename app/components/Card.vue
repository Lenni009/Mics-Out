<template>
  <div class="card-wrapper">
    <slot></slot>
  </div>
</template>

<style scoped>
.card-wrapper {
  position: relative;
  background-color: var(--light-color);
  color: var(--dark-color);
  padding: 1rem;
  align-self: flex-start;

  &.full-width {
    align-self: unset;
  }
}
</style>
