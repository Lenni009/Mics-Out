<script setup lang="ts">
defineProps<Profile>();
</script>

<template>
  <div class="profile-wrapper">
    <img
      :alt="`Bild von ${name}`"
      :src="img"
      class="character-img"
    />
    <div class="profile">
      <p class="profile-header">Steckbrief</p>
      <h4 class="m-0">{{ name }}</h4>
      <div class="role">
        <p class="text-bold">Rolle</p>
        <p>{{ role }}</p>
      </div>
      <ul>
        <li
          v-for="bullet in bulletPoints"
          :key="bullet"
        >
          {{ bullet }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.profile-wrapper {
  background-color: var(--primary-color);
  color: var(--light-color);
  padding: 1rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap-reverse;

  & > * {
    flex: 1;
  }
}

.character-img {
  max-width: 250px;
}

.profile-header {
  color: var(--accent-color);
}

.role {
  display: flex;
  gap: 0.5rem;
  border-block: 2px solid alpha(from var(--light-color) / 30%);

  & > * {
    flex: 1;
  }
}
</style>
