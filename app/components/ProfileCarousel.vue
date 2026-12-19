<script setup lang="ts">
import { profiles } from '~/variables/profiles';

const totalAmountOfPages = profiles.length;
const { state: profile, index: currentPage, next, prev, go: goToPage } = useCycleList(profiles);

const tabletBreakpoint = 630;
const mobileBreakpoint = 450;
const { width } = useWindowSize();
const isMobile = computed(() => width.value < mobileBreakpoint);
const isTablet = computed(() => width.value < tabletBreakpoint);
</script>

<template>
  <div class="carousel-wrapper">
    <Card>
      <div class="carousel-content-wrapper">
        <div class="header">
          <h3 class="m-0 heading">Personen der Story</h3>
          <div>{{ currentPage + 1 }} / {{ totalAmountOfPages }}</div>
        </div>
        <Profile v-bind="profile" />
        <div class="paginator">
          <button
            v-if="!isTablet || isMobile"
            class="base-btn action-btn"
            @click="prev()"
          >
            <Icon
              class="icon"
              name="material-symbols:arrow-left-alt"
            />
            <span>Zurück</span>
          </button>
          <ClientOnly>
            <div
              v-if="!isMobile"
              class="jump-btns"
            >
              <button
                v-for="n in totalAmountOfPages"
                :class="{ 'action-btn': currentPage === n - 1 }"
                :key="n"
                class="base-btn page-btn"
                @click="goToPage(n - 1)"
              >
                {{ n }}
              </button>
            </div>
          </ClientOnly>
          <button
            v-if="!isTablet || isMobile"
            class="base-btn action-btn"
            @click="next()"
          >
            <span>Weiter</span>
            <Icon
              class="icon"
              name="material-symbols:arrow-right-alt"
            />
          </button>
        </div>
      </div>
    </Card>
  </div>
</template>

<style scoped>
.carousel-wrapper {
  margin-inline: auto;
  width: min(100%, 900px);
}

.carousel-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.header {
  flex-wrap: wrap;
  align-items: center;

  .heading {
    font-size: 1.5rem;
    font-weight: var(--heading-weight);
  }
}

.header,
.paginator,
.jump-btns {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
}

.paginator:has(> :only-child) {
  justify-content: center;
}

.jump-btns {
  gap: 0.5rem;
}

.base-btn {
  transition:
    background-color var(--transition-duration),
    color var(--transition-duration);
  cursor: pointer;
}

.page-btn {
  color: var(--dark-color);
  border: 1px solid var(--primary-color);
  aspect-ratio: 1;
  width: 2.5rem;
}

.action-btn {
  display: flex;
  gap: 0.25rem;
  align-items: center;
  justify-content: center;
  color: var(--light-color);
  background-color: var(--primary-color);
  padding: 0.5rem;
  border: none;

  &:hover {
    background-color: var(--primary-color-hover);
  }

  .icon {
    font-size: 1rem;
  }
}
</style>
