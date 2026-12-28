<script setup lang="ts">
defineProps<{
  fullWidth?: boolean;
}>();
</script>

<template>
  <Card :full-width>
    <div class="tape-container">
      <div class="tape-wrapper">
        <div class="tape"></div>
      </div>
    </div>
    <div class="post-it-content">
      <slot></slot>
    </div>
  </Card>
</template>

<style scoped>
.post-it-content {
  position: relative;
}

.tape-container {
  position: absolute;
  inset: 0;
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
      top: -0.5rem;
      rotate: -1deg;
      opacity: 0.9;
      margin-inline: 1.5rem;
    }
  }
}
</style>
