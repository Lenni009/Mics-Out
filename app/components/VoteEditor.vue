<script setup lang="ts">
import { createVoteOptions, deleteVote, deleteVoteOptions, updateVote, updateVoteOptions } from '~/utils/api';

const props = defineProps<{
  vote: Vote;
}>();
const emit = defineEmits(['close', 'save']);

const { cloned: editableVote } = useCloned(props.vote);

const voteId = computed(() => props.vote.voteId);

const removedOptions = ref<number[]>([]);
const renderOptions = computed(() =>
  editableVote.value.options.filter((item) => !removedOptions.value.includes(item.optionId)),
);

const addedOptions = ref<{ optionId: string; optionText: string; optionImage: string | null }[]>([]);

async function saveEdits() {
  const requests: Promise<unknown>[] = [];

  const newQuestion = editableVote.value.question;
  if (props.vote.question !== newQuestion) requests.push(updateVote(voteId.value, newQuestion));

  const changedOptions = editableVote.value.options.filter(({ optionId, optionImage, optionText }) => {
    const originalOption = props.vote.options.find((item) => item.optionId === optionId);
    return originalOption?.optionImage !== optionImage || originalOption.optionText !== optionText;
  });

  if (changedOptions.length) requests.push(updateVoteOptions(changedOptions));
  if (removedOptions.value.length) requests.push(deleteVoteOptions(removedOptions.value));
  if (addedOptions.value.length) requests.push(createVoteOptions(voteId.value, addedOptions.value));

  await Promise.all(requests);
  emit('save');
}

function removeOption(optionId: number) {
  removedOptions.value.push(optionId);
}

function addOption() {
  addedOptions.value.push({
    optionId: useId(),
    optionText: '',
    optionImage: null,
  });
}

function removeNewOption(optionIdToRemove: string) {
  addedOptions.value = addedOptions.value.filter(({ optionId }) => optionId !== optionIdToRemove);
}

async function requestVoteDeletion() {
  await deleteVote(voteId.value);
  emit('save');
  emit('close');
}
</script>

<template>
  <div class="editor-header">
    <p class="text-bold">ID Bearbeiten: {{ editableVote.voteId }}</p>
    <button @click="emit('close')">Schließen</button>
    <button @click="requestVoteDeletion()">Abstimmung löschen</button>
  </div>
  <label>
    <span>Frage</span>
    <input
      v-model="editableVote.question"
      type="text"
    />
  </label>
  <p>Optionen</p>
  <div
    v-for="option in renderOptions"
    :key="option.optionId"
  >
    <span>{{ option.optionId }}</span>
    <label>
      <span>Text</span>
      <input
        v-model="option.optionText"
        type="text"
      />
    </label>
    <label>
      <span>Bild</span>
      <input
        v-model="option.optionImage"
        type="text"
      />
    </label>
    <button @click="removeOption(option.optionId)">Option löschen</button>
  </div>

  <p>Neue Optionen</p>
  <div
    v-for="option in addedOptions"
    :key="option.optionId"
  >
    <span>{{ option.optionId }}</span>
    <label>
      <span>Text</span>
      <input
        v-model="option.optionText"
        type="text"
      />
    </label>
    <label>
      <span>Bild</span>
      <input
        v-model="option.optionImage"
        type="text"
      />
    </label>
    <button @click="removeNewOption(option.optionId)">Option löschen</button>
  </div>
  <button @click="addOption()">Option hinzufügen</button>
  <button @click="saveEdits()">Speichern</button>
</template>
