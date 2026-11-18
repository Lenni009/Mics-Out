<template>
  <header class="header container">
    <div class="header-left">
      <NuxtLink
        class="title-link"
        href="/"
      >
        <h1 class="main-title m-0">Mic's Out</h1>
      </NuxtLink>
    </div>

    <div class="header-center">
      <a href="">Die Show</a>
      <a href="">So funktioniert's</a>
      <a href="">Dabei sein</a>
      <a href="">Über uns</a>
    </div>

    <div class="header-right">
      <a
        class="ticket-button"
        href=""
        target="_blank"
      >
        <span>Tickets sichern</span>
        <Icon name="material-symbols:arrow-outward" />
      </a>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  padding-block: 1rem;
}

.header-center {
  display: flex;

  & > * {
    color: black;
    text-decoration: none;
    padding: 1rem;
    transition: background-color 0.3s;

    &:hover {
      background-color: var(--light-color-hover);
    }
  }
}

.title-link,
.ticket-button {
  text-decoration: none;

  .main-title {
    font-size: 1rem;
    color: var(--primary-color);
  }
}

.header-left,
.header-center,
.header-right {
  display: flex;
  align-items: center;
}

.ticket-button {
  padding: 1rem;
  background-color: var(--primary-color);
  color: var(--light-color);
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
</style>
