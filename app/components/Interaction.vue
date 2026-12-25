<script setup lang="ts">
import { getSpecificVoteData, getVoteData, submitVote } from '~/utils/api';
import { characterImages } from '~/variables/characters';

const voteOption = ref<number>();

const { data, refresh } = await getVoteData();

useIntervalFn(() => refresh(), 2000);

const voteId = computed(() => data.value?.voteId ?? 0);
const hasVoted = computed(() => data.value?.hasVoted ?? false);

const { data: voteData } = await getSpecificVoteData(voteId);

const isVoteButtonClickable = computed(() => voteOption.value !== undefined && !hasVoted.value);

async function vote() {
  if (voteId.value === 0 || voteOption.value === undefined || hasVoted.value) return;
  await submitVote(voteId.value, voteOption.value);
  await refresh();
}

function isProperCharacterName(name: string): name is keyof typeof characterImages {
  return name in characterImages;
}

const getImageFromName = (name: string) => (isProperCharacterName(name) ? characterImages[name] : name);
</script>

<template>
  <template v-if="voteData && !hasVoted && voteId">
    <p class="question text-bold">{{ voteData.question }}</p>
    <div class="vote-options">
      <label
        v-for="{ optionId, optionText, optionImage } in voteData.options"
        :class="{ 'is-selected': voteOption === optionId }"
        :key="optionId"
        class="vote-option"
      >
        <input
          v-model="voteOption"
          :value="optionId"
          name="suspect"
          type="radio"
        />

        <div class="option-header">
          <span class="option-text">{{ optionText }}</span>
          <span class="selection-indicator">
            <span></span>
          </span>
        </div>

        <img
          v-if="optionImage"
          :src="getImageFromName(optionImage)"
          alt="Foto der Person"
          class="option-image"
        />
      </label>
    </div>

    <button
      :disabled="!isVoteButtonClickable"
      :inert="!isVoteButtonClickable"
      type="button"
      class="action-btn base-btn submit-btn"
      @click="vote()"
    >
      Abschicken
    </button>
  </template>
  <p v-else-if="hasVoted">Du hast erfolgreich abgestimmt!</p>
  <p v-else>Gerade läuft keine Abstimmung</p>
</template>

<style scoped>
.question {
  font-size: larger;
}

.submit-btn {
  margin-block-start: 1rem;
  font-size: large;
  padding: 1rem;

  &[inert] {
    background-color: color-mix(in srgb, var(--primary-color) 100%, white 40%);
  }
}

.vote-options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
  width: 100%;
}

.vote-option {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border: 2px solid alpha(from var(--secondary-color) / 75%);
  border-radius: 14px;
  background: var(--light-color);
  cursor: pointer;
  overflow: hidden;
  transition:
    background-color var(--transition-duration),
    border-color var(--transition-duration);

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  &:hover {
    border-color: var(--primary-color);
    background: var(--light-color-hover);
  }

  /* Selected card */
  &.is-selected {
    border-color: var(--primary-color);
    background: var(--light-color-hover);

    .option-text {
      color: var(--primary-color);
      font-weight: 700;
    }

    .selection-indicator {
      background: var(--primary-color);
      border-color: var(--primary-color);

      span {
        transform: scale(1);
      }
    }
  }

  /* Keyboard accessibility */
  &:focus-within {
    outline: 1px solid var(--accent-color);
  }
}

/* Header */
.option-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  padding: 0 4px;
}

/* Selection indicator */
.selection-indicator {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border: 2px solid var(--secondary-color);
  border-radius: 50%;
  display: grid;
  place-items: center;

  span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent-color);
    transform: scale(0);
  }
}

/* Image */
.option-image {
  object-fit: contain;
}
</style>
