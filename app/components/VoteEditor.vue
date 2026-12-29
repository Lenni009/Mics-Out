<script setup lang="ts">
const props = defineProps<{
  vote: Vote;
}>();
const emit = defineEmits(['close']);

const { cloned: editableVote } = useCloned(props.vote);

async function saveEdits() {
  const question = '';
  const changedOptions = [];
  const removedOptions = [];
  const addedOptions = [];
}
</script>

<template>
  <div class="editor-header">
    <p class="text-bold">ID Bearbeiten: {{ editableVote.voteId }}</p>
    <button @click="emit('close')">Schließen</button>
  </div>
  <label>
    <span>Frage</span>
    <input
      :value="editableVote.question"
      type="text"
    />
  </label>
  <p>Optionen</p>
  <div
    v-for="option in editableVote.options"
    :key="option.optionId"
  >
    <span>{{ option.optionId }}</span>
    <label>
      <span>Bild</span>
      <input
        :value="option.optionText"
        type="text"
      />
    </label>
    <label>
      <span>Text</span>
      <input
        :value="option.optionImage"
        type="text"
      />
    </label>
    <button>Option löschen</button>
  </div>
  <button>Option hinzufügen</button>
  <button @click="saveEdits()">Speichern</button>
</template>
