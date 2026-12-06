<script setup lang="ts">
const route = useRoute();

const isLegalPage = computed(() => route.meta.isInfoPage);
</script>

<template>
  <PageHeader />
  <NuxtPage />
  <PageFooter v-if="!isLegalPage" />
</template>
