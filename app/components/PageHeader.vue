<template>
  <header class="header">
    <NuxtLink
      class="title-link"
      href="/"
    >
      <h1 class="main-title m-0">Mic's Out</h1>
    </NuxtLink>
    <div class="link-list">
      <a href="https://links.micsout.de">Links</a>
      <a href="https://tickets.micsout.de">Tickets</a>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  background-color: red;
  padding: 0.5rem;
  border-block-end: 1px solid black;

  .link-list {
    display: flex;
    gap: 0.5rem;
  }
}

.title-link {
  text-decoration: none;

  .main-title {
    font-size: 1rem;
    font-weight: normal;
    color: black;
  }
}
</style>
