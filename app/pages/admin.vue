<script setup lang="ts">
import { getAllVoteData, updateVoteStatus } from '~/utils/api';
import { characterImages } from '~/variables/characters';

const { data: votes, refresh } = await getAllVoteData();

const activeVoteId = computed(() => votes.value?.find((item) => item.isOpen || item.showResult)?.voteId);
const showOptions = ref<number>();

const editVote = ref<Vote>();

const actionTimeout = 3000; // 3 seconds between actions to allow clients to get new data
const { start, isPending } = useTimeout(actionTimeout, { controls: true });

function getMode(vote: Vote) {
  if (!vote.isOpen && !vote.showResult) {
    return vote.hasStarted ? 'Beendet' : 'Inaktiv';
  }

  return vote.showResult ? 'Ergebnisse' : 'Abstimmung';
}

type VoteMode = 'inactive' | 'open' | 'results';

async function changeVoteMode(vote: Vote, newMode: VoteMode) {
  if (isPending.value) return;
  start();
  switch (newMode) {
    case 'inactive':
      setVoteInactive(vote);
      break;
    case 'open':
      setVoteActive(vote);
      break;
    case 'results':
      setVoteShowResults(vote);
      break;
  }
  await updateVoteStatus(vote.voteId, vote.isOpen, vote.showResult);
  await refresh();
}

function setVoteActive(vote: Vote) {
  vote.isOpen = true;
  vote.showResult = false;
}

function setVoteShowResults(vote: Vote) {
  vote.isOpen = false;
  vote.showResult = true;
}

function setVoteInactive(vote: Vote) {
  vote.isOpen = false;
  vote.showResult = false;
}

function toggleOptions(voteId: number) {
  showOptions.value = showOptions.value === voteId ? undefined : voteId;
}
</script>

<template>
  <main class="container">
    <table class="vote-table">
      <!-- header -->
      <thead>
        <tr>
          <th>ID</th>
          <th>Frage</th>
          <th>Status</th>
          <th>Status ändern</th>
          <th>Optionen</th>
        </tr>
      </thead>

      <!-- body -->
      <tbody>
        <template
          v-for="vote in votes"
          :key="vote.voteId"
        >
          <tr :class="{ active: activeVoteId === vote.voteId, started: vote.hasStarted }">
            <td>{{ vote.voteId }}</td>
            <td>{{ vote.question }}</td>
            <td>{{ getMode(vote) }}</td>
            <td>
              <template v-if="!activeVoteId || activeVoteId === vote.voteId">
                <button
                  v-if="!vote.isOpen && !vote.showResult && !vote.hasStarted"
                  :disabled="isPending"
                  @click="changeVoteMode(vote, 'open')"
                >
                  Abstimmung starten
                </button>
                <button
                  v-else-if="vote.isOpen"
                  :disabled="isPending"
                  @click="changeVoteMode(vote, 'results')"
                >
                  Abstimmung beenden
                </button>
                <button
                  v-else-if="vote.showResult"
                  :disabled="isPending"
                  @click="changeVoteMode(vote, 'inactive')"
                >
                  Abstimmung verstecken
                </button>
              </template>
            </td>

            <td>
              <button @click="toggleOptions(vote.voteId)">
                {{ showOptions === vote.voteId ? 'Zuklappen' : 'Aufklappen' }}
              </button>
              <button
                v-if="activeVoteId !== vote.voteId && !vote.hasStarted"
                @click="editVote = vote"
              >
                Bearbeiten
              </button>
            </td>
          </tr>
          <tr>
            <td
              v-if="showOptions === vote.voteId"
              colspan="5"
            >
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Text</th>
                    <th>Bild</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="option in vote.options"
                    :key="option.optionId"
                  >
                    <td>{{ option.optionId }}</td>
                    <td>{{ option.optionText }}</td>
                    <td>
                      <template v-if="option.optionImage">
                        <span v-if="option.optionImage in characterImages">
                          {{ option.optionImage }}
                        </span>
                        <img
                          v-else
                          :src="option.optionImage"
                          alt="Bild für diese Option"
                          width="100"
                        />
                      </template>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </template>
      </tbody>
    </table>

    <VoteCreator @save="refresh()" />

    <VoteEditor
      v-if="editVote && activeVoteId !== editVote.voteId"
      :vote="editVote"
      @close="editVote = undefined"
      @save="refresh()"
    />
  </main>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;

  .active {
    background-color: var(--light-color-hover);
  }

  .started:not(.active) {
    background-color: lightgreen;
  }

  th,
  td {
    text-align: left;
    border: 1px solid var(--dark-color);
    padding: 0.25rem;
  }
}
</style>
