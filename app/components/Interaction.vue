<script setup lang="ts">
import { getVoteData, submitVote } from '~/utils/api';

const options = ref(['Julian', 'Vera']);
const voteOption = ref<number>();

const { data, refresh } = await getVoteData();

useIntervalFn(() => refresh(), 2000);

const voteId = computed(() => data.value?.voteId ?? null);
const hasVoted = computed(() => data.value?.hasVoted ?? false);

// const isVoteButtonClickable = computed(() => voteOption.value !== undefined && !hasVoted.value);
const isVoteButtonClickable = true;

async function vote() {
  if (voteId.value === null || voteOption.value === undefined || hasVoted.value) return;
  await submitVote(voteId.value, voteOption.value);
  await refresh();
}
</script>

<template>
  <label
    v-for="(name, index) in options"
    :key="name"
  >
    <input
      type="radio"
      name="suspect"
      :value="index"
      v-model="voteOption"
    />
    <span>{{ name }}</span>
  </label>

  <button
    :disabled="!isVoteButtonClickable"
    type="button"
    @click="vote()"
  >
    Abschicken
  </button>
</template>
