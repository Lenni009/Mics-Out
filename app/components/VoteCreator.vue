<script setup lang="ts">
import { createVote } from '~/utils/api';

const emit = defineEmits(['save']);

const newQuestion = ref('');

async function addVote() {
  if (!newQuestion.value) return;
  await createVote(newQuestion.value);
  emit('save');
  newQuestion.value = '';
}
</script>

<template>
  <form class="vote-creator">
    <label class="input-wrapper">
      <span>Frage:</span>
      <input
        type="text"
        v-model="newQuestion"
      />
    </label>
    <button
      :disabled="!newQuestion"
      type="submit"
      @click.prevent="addVote()"
    >
      Neue Abstimmung erstellen
    </button>
  </form>
</template>

<style scoped>
.vote-creator {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-block: 1rem;

  .input-wrapper {
    display: flex;
    gap: 0.5rem;

    input {
      field-sizing: content;
      min-width: 150px;
    }
  }
}
</style>
