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

    <div class="header-right">
      <div class="nav-links">
        <a href="">Die Show</a>
        <a href="">So funktioniert's</a>
        <a href="">Dabei sein</a>
        <a href="">Über uns</a>
      </div>
      <TicketButton
        background-color="var(--primary-color)"
        color="var(--light-color)"
        hover-background="var(--primary-color-hover)"
        hover-color="var(--light-color)"
      />
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  padding-block: 1rem;
}

.header-right,
.nav-links {
  display: flex;
}

.header-right {
  gap: 0.5rem;
}

.nav-links > * {
  color: var(--dark-color);
  text-decoration: none;
  padding: 1rem;
  transition: background-color var(--transition-duration);

  &:hover {
    background-color: var(--light-color-hover);
  }
}

.title-link {
  text-decoration: none;

  .main-title {
    font-size: 1rem;
    color: var(--primary-color);
  }
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
}
</style>
