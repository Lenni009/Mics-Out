<script setup lang="ts">
import { getSpecificVoteResult } from '~/utils/api';

const props = defineProps<{ voteId: number }>();

const { data: voteResult } = await getSpecificVoteResult(props.voteId);

const totalVotes = computed(() => voteResult.value?.options.reduce((sum, option) => sum + option.voteCount, 0));

function getPercentage(votes: number) {
  if (!totalVotes.value) return 0;
  return (votes / totalVotes.value) * 100;
}
const getRoundedPercentage = (percentage: number) => Math.round(getPercentage(percentage));
</script>

<template>
  <p v-if="!voteResult">Ergebnisse laden...</p>

  <template v-else>
    <p class="question text-bold">{{ voteResult.question }}</p>
    <div class="poll-results">
      <div class="poll-header">
        <span>Ergebnisse</span>
        <span>{{ totalVotes }} {{ totalVotes === 1 ? 'Stimme' : 'Stimmen' }}</span>
      </div>

      <div
        v-for="option in voteResult.options"
        :key="option.optionId"
        class="poll-option"
      >
        <div class="option-info">
          <span class="option-text">
            {{ option.optionText }}
          </span>

          <span class="option-percentage"> {{ getRoundedPercentage(option.voteCount) }}% </span>
        </div>

        <div class="progress-track">
          <progress
            :value="getPercentage(option.voteCount)"
            max="100"
          >
            {{ getRoundedPercentage(option.voteCount) }}%
          </progress>
        </div>

        <div class="option-votes">
          {{ option.voteCount }}
          {{ option.voteCount === 1 ? 'Stimme' : 'Stimmen' }}
        </div>
      </div>
    </div>
  </template>
</template>

<style scoped>
.question {
  font-size: larger;
}

.poll-results {
  background: var(--light-color);
  color: var(--dark-color);
  padding: 24px;
  border-radius: 12px;
  font-family: inherit;
}

.poll-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  margin-bottom: 24px;
  color: var(--secondary-color);
  gap: 1rem;
}

.poll-option {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

.option-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.option-text {
  font-weight: 600;
  color: var(--dark-color);
}

.option-percentage {
  font-weight: 700;
  color: var(--primary-color);
  white-space: nowrap;
}

progress {
  --border-radius: 20px;
  --fill-color: var(--primary-color);
  --transition: width var(--transition-duration);
  appearance: none;
  width: 100%;
  border: none;

  &,
  &::-webkit-progress-bar {
    border-radius: var(--border-radius);
    background: var(--light-color-hover);
  }

  /* these MUST be separate, otherwise the webkit selector won't work for Chromium */
  &::-webkit-progress-value {
    border-radius: var(--border-radius);
    background: var(--fill-color);
    transition: var(--transition);
  }

  &::-moz-progress-bar {
    border-radius: var(--border-radius);
    background: var(--fill-color);
    transition: var(--transition);
  }
}

.option-votes {
  text-align: right;
  font-size: 12px;
  color: var(--secondary-color);
  margin-top: 5px;
}
</style>
