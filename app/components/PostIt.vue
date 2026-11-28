<template>
  <div class="wrapper">
    <div class="tape-wrapper">
      <div class="tape"></div>
    </div>
    <slot></slot>
  </div>
</template>

<style scoped>
.wrapper {
  background-color: var(--light-color);
  color: var(--dark-color);
  padding: 1rem;
  container-type: inline-size;

  .tape-wrapper {
    position: absolute;
    width: 100cqi;
    display: flex;
    justify-content: center;

    .tape {
      display: block;
      height: 1rem;
      width: 120px;
      background-color: var(--accent-color);
      position: relative;
      top: -1.5rem;
      rotate: -1deg;
      opacity: 0.9;
    }
  }
}
</style>
