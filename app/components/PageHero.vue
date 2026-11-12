<template>
  <div class="hero text-center">
    <h2 class="title">Mic's Out</h2>
    <p class="subheader">Die letzte Show</p>
  </div>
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

  .subheader {
  }
}
</style>
