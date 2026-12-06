<template>
  <CorkBackground>
  <section class="hero text-center">
      <h2 class="title">Mic's Out</h2>
      <p>Die letzte Show</p>
    </section>
  </CorkBackground>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  justify-content: center;
  height: 20rem;

  & > * {
    margin: 0;
  }

  .title {
    font-size: large;
  }
}
</style>
