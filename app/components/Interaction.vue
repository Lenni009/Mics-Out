<script setup lang="ts">
import { getVoteData } from '~/utils/api';

const { data, refresh } = await getVoteData();

const refreshInterval = 2000; // interval in which the page refreshes its data
useIntervalFn(() => refresh(), refreshInterval);
</script>

<template>
  <p v-if="!data?.voteId">Gerade läuft keine Abstimmung</p>

  <Vote
    v-else-if="!data.hasVoted"
    :vote-id="data.voteId"
    @vote="refresh()"
  />

  <VoteResult
    v-else-if="data.showResult"
    :vote-id="data.voteId"
  />

  <p v-else-if="!data.showResult && data.hasVoted">Du hast erfolgreich abgestimmt!</p>
</template>
