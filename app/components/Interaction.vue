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
  <template v-if="voteData && !hasVoted">
    <p>{{ voteData.question }}</p>
    <label
      v-for="{ optionId, optionText, optionImage } in voteData.options"
      :key="optionId"
    >
      <input
        type="radio"
        name="suspect"
        :value="optionId"
        v-model="voteOption"
      />
      <span>{{ optionText }}</span>
      <img
        v-if="optionImage"
        :src="getImageFromName(optionImage)"
        alt="Foto der Person"
      />
    </label>

    <button
      :disabled="!isVoteButtonClickable"
      type="button"
      @click="vote()"
    >
      Abschicken
    </button>
  </template>
  <p v-else-if="hasVoted">Du hast erfolgreich abgestimmt!</p>
  <p v-else>Gerade läuft keine Abstimmung</p>
</template>
