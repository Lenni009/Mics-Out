<script setup lang="ts">
import { getSpecificVoteData, getVoteData } from '~/utils/api';

const { data, refresh } = await getVoteData();

useIntervalFn(() => refresh(), 2000);

const voteId = computed(() => data.value?.voteId ?? 0);
const hasVoted = computed(() => data.value?.hasVoted ?? false);

const { data: voteData } = await getSpecificVoteData(voteId);
</script>

<template>
  <Vote
    v-if="voteData && !hasVoted && voteId"
    v-bind="voteData"
    :vote-id="voteId"
    @vote="refresh()"
  />

  <p v-else-if="hasVoted">Du hast erfolgreich abgestimmt!</p>
  <p v-else>Gerade läuft keine Abstimmung</p>
</template>
