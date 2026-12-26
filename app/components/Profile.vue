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
      <p class="m-0 profile-heading uppercase">Steckbrief</p>
      <h4 class="m-0 profile-name">{{ name }}</h4>
      <div class="role">
        <p class="text-bold">Rolle</p>
        <p>{{ role }}</p>
      </div>
      <ul class="profile-description">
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
  max-width: min(100%, 250px);
  margin-inline: auto;
}

.profile-name {
  font-size: 2.5rem;
  font-weight: var(--heading-weight);
  margin-block: 0.5rem 1rem;
}

.profile-heading {
  color: var(--accent-color);
  font-weight: 500;
  letter-spacing: 2px;
}

.role {
  display: flex;
  gap: 0.5rem;
  border-block: 2px solid alpha(from var(--light-color) / 30%);

  & > * {
    flex: 1;
  }
}

.profile-description {
  padding-inline-start: 1.5rem;
}
</style>
