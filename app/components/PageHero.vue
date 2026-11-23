<template>
  <section class="hero text-center">
    <h2 class="title">Mic's Out</h2>
    <p>Die letzte Show</p>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  justify-content: center;
  background-color: blue;
  height: 20rem;

  & > * {
    margin: 0;
  }

  .title {
    font-size: large;
  }
}
</style>
