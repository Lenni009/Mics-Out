<script setup lang="ts">
import { createVoteOptions, deleteVote, deleteVoteOptions, updateVote, updateVoteOptions } from '~/utils/api';
import { characterImages } from '~/variables/characters';

const props = defineProps<{
  vote: Vote;
}>();
const emit = defineEmits(['close', 'save']);

const modal = useTemplateRef('modal');
const openModal = () => modal.value?.showModal();
const closeModal = () => modal.value?.close();

const { cloned: editableVote } = useCloned(props.vote);

const voteId = computed(() => props.vote.voteId);

const removedOptions = ref<number[]>([]);
const renderOptions = computed(() =>
  editableVote.value.options.filter((item) => !removedOptions.value.includes(item.optionId)),
);

const addedOptions = ref<VoteOption[]>([]);

const newOptionId = ref(1);

const replaceEmptyImageWithNull = ({ optionImage, ...option }: VoteOption) => ({
  optionImage: optionImage || null,
  ...option,
});

const replaceEmptyImagesWithNull = (options: VoteOption[]) =>
  options.map((option) => replaceEmptyImageWithNull(option));

async function saveEdits() {
  const requests: Promise<unknown>[] = [];

  const newQuestion = editableVote.value.question;
  if (props.vote.question !== newQuestion) requests.push(updateVote(voteId.value, newQuestion));

  const changedOptions = replaceEmptyImagesWithNull(editableVote.value.options).filter(
    ({ optionId, optionImage, optionText }) => {
      const originalOption = props.vote.options.find((item) => item.optionId === optionId);
      return originalOption?.optionImage !== optionImage || originalOption.optionText !== optionText;
    },
  );

  if (changedOptions.length) requests.push(updateVoteOptions(changedOptions));
  if (removedOptions.value.length) requests.push(deleteVoteOptions(removedOptions.value));
  const transformedAddedOptions = replaceEmptyImagesWithNull(addedOptions.value).map(({ optionText, optionImage }) => ({
    optionText,
    optionImage,
  }));
  if (addedOptions.value.length) requests.push(createVoteOptions(voteId.value, transformedAddedOptions));

  await Promise.all(requests);
  saveAndClose();
}

function removeOption(optionId: number) {
  removedOptions.value.push(optionId);
}

function addOption() {
  addedOptions.value.push({
    optionId: newOptionId.value++,
    optionText: '',
    optionImage: null,
  });
}

function removeNewOption(optionIdToRemove: number) {
  addedOptions.value = addedOptions.value.filter(({ optionId }) => optionId !== optionIdToRemove);
}

async function requestVoteDeletion() {
  await deleteVote(voteId.value);
  saveAndClose();
}

function saveAndClose() {
  emit('save');
  emit('close');
}

const validCharacterImageNames = Object.keys(characterImages);
const charactersId = useId();
const textInput = useId();
const imageInput = useId();
</script>

<template>
  <div class="editor-header">
    <p class="text-bold">Abstimmungs-ID bearbeiten: {{ editableVote.voteId }}</p>
    <div class="header-right">
      <button
        class="delete-button"
        @click="openModal()"
      >
        Abstimmung löschen
      </button>
      <button @click="emit('close')">Schließen</button>
    </div>
  </div>
  <dialog
    ref="modal"
    @click.self="closeModal()"
  >
    <div>
      <p>Abstimmung wirklich löschen?</p>
      <p><span class="text-bold">Frage:</span> {{ vote.question }}</p>
      <form
        class="action-buttons"
        method="dialog"
      >
        <button type="submit">Abbrechen</button>
        <button
          class="delete-button"
          type="submit"
          @click="requestVoteDeletion()"
        >
          Löschen
        </button>
      </form>
    </div>
  </dialog>
  <label class="question-input">
    <span>Frage:</span>
    <input
      v-model="editableVote.question"
      type="text"
    />
  </label>
  <p>Optionen</p>
  <div class="option-table">
    <div class="text-bold">ID</div>
    <div
      :id="textInput"
      class="text-bold"
    >
      Text
    </div>
    <div
      :id="imageInput"
      class="text-bold"
    >
      Bild
    </div>
    <div class="text-bold">Aktionen</div>
    <template
      v-for="option in renderOptions"
      :key="option.optionId"
    >
      <span>{{ option.optionId }}</span>
      <div>
        <input
          v-model="option.optionText"
          :aria-labelledby="textInput"
          type="text"
        />
      </div>
      <div>
        <input
          v-model="option.optionImage"
          :aria-labelledby="imageInput"
          :list="charactersId"
          type="text"
        />
      </div>
      <div>
        <button @click="removeOption(option.optionId)">Option löschen</button>
      </div>
    </template>
  </div>

  <p>Neue Optionen</p>
  <div class="option-table">
    <div class="text-bold">ID</div>
    <div class="text-bold">Text</div>
    <div class="text-bold">Bild</div>
    <div class="text-bold">Aktionen</div>
    <template
      v-for="option in addedOptions"
      :key="option.optionId"
    >
      <span>{{ option.optionId }}</span>
      <div>
        <input
          v-model="option.optionText"
          :aria-labelledby="textInput"
          type="text"
        />
      </div>
      <div>
        <input
          v-model="option.optionImage"
          :aria-labelledby="imageInput"
          :list="charactersId"
          type="text"
        />
      </div>
      <div>
        <button @click="removeNewOption(option.optionId)">Option löschen</button>
      </div>
    </template>
  </div>
  <button @click="addOption()">Option hinzufügen</button>
  <div>
    <button
      class="save-button"
      @click="saveEdits()"
    >
      Speichern
    </button>
  </div>

  <datalist :id="charactersId">
    <option
      v-for="name in validCharacterImageNames"
      :key="name"
      :value="name"
    ></option>
  </datalist>
</template>

<style scoped>
.option-table {
  display: grid;
  grid-template-columns: min-content 1fr 1fr max-content;

  & > * {
    padding: 0.25rem 0.5rem;
    border-block-end: 1px solid var(--dark-color);
  }
}

input {
  field-sizing: content;
  min-width: min(100%, 150px);
}

.editor-header {
  display: flex;
  justify-content: space-between;

  .header-right {
    display: flex;
    gap: 0.5rem;
  }
}

.question-input {
  display: flex;
  gap: 0.5rem;
}

.save-button {
  margin-block: 1rem;
  padding: 0.5rem;
}

.delete-button {
  background-color: coral;
  border-radius: 0.25rem;

  &:hover {
    background-color: red;
  }
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: right;
}
</style>
