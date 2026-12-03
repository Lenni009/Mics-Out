<template>
  <CorkBackground>
    <main class="container story-wrapper">
      <PostIt>
        <h2 class="m-0">Die Story</h2>
      </PostIt>
      <div>
        <PostIt />
      </div>
      <div class="post-it-list">
        <Card
          v-for="n in 8"
          :key="n"
          :tape="false"
        />
      </div>
    </main>
  </CorkBackground>
</template>

<style scoped>
.story-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-it-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  & > * {
    flex: 1;
    flex-basis: 15rem;
  }
}
</style>
