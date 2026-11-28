<script setup lang="ts">
defineProps<{
  heading: string;
  description: string;
  img?: {
    src: string;
    alt: string;
  };
}>();
</script>

<template>
  <PostIt>
    <article class="social-post">
      <div class="content">
        <slot>
          <img
            v-if="img"
            :alt="img.alt"
            :src="img.src"
          />
        </slot>
      </div>
      <h3 class="m-0">{{ heading }}</h3>
      <p class="m-0">{{ description }}</p>
    </article>
  </PostIt>
</template>

<style scoped>
.social-post {
  background-color: var(--light-color);
  color: var(--dark-color);
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0.5rem;
  gap: 0.25rem;

  .content {
    flex: 1;
    background-color: var(--light-color-hover);
    padding: 0.5rem;
  }
}
</style>
