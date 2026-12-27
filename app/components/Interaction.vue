<script setup lang="ts">
import { getSpecificVoteData, getSpecificVoteResult, getVoteData } from '~/utils/api';

const { data, refresh } = await getVoteData();

const refreshInterval = 2000; // interval in which the page refreshes its data
useIntervalFn(() => refresh(), refreshInterval);

const voteId = computed(() => data.value?.voteId ?? 0);
const hasVoted = computed(() => data.value?.hasVoted ?? false);
const showResult = computed(() => data.value?.showResult ?? false);

const { data: voteData } = await getSpecificVoteData(voteId);
const { data: voteResult, refresh: getVoteResult } = await getSpecificVoteResult(voteId);

watchEffect(async () => {
  if (showResult.value) await getVoteResult();
});
</script>

<template>
  <Vote
    v-if="voteData && !hasVoted && voteId"
    v-bind="voteData"
    :vote-id="voteId"
    @vote="refresh()"
  />

  <VoteResult
    v-else-if="voteResult && showResult"
    v-bind="voteResult"
  />

  <p v-else-if="!showResult && hasVoted">Du hast erfolgreich abgestimmt!</p>
  <p v-else>Gerade läuft keine Abstimmung</p>
</template>
