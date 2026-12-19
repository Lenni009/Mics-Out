<script setup lang="ts">
import { profiles } from '~/variables/profiles';

const totalAmountOfPages = profiles.length;
const { state, index: currentPage, next, prev, go: goToPage } = useCycleList(profiles);
</script>

<template>
  <PostIt>
    <div class="header">
      <h3 class="m-0">Personen der Story</h3>
      <div>{{ currentPage + 1 }} / {{ totalAmountOfPages }}</div>
    </div>
    <Profile v-bind="state" />
    <div class="paginator">
      <button
        class="action-btn"
        @click="prev()"
      >
        Zurück
      </button>
      <div class="jump-btns">
        <button
          v-for="n in totalAmountOfPages"
          :class="{ 'action-btn': currentPage === n - 1 }"
          :key="n"
          class="page-btn"
          @click="goToPage(n - 1)"
        >
          {{ n }}
        </button>
      </div>
      <button
        class="action-btn"
        @click="next()"
      >
        Weiter
      </button>
    </div>
  </PostIt>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.paginator,
.jump-btns {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
}

.page-btn {
  color: var(--dark-color);
  border: 1px solid var(--primary-color);
}

.action-btn {
  color: var(--light-color);
  background-color: var(--primary-color);
}
</style>
