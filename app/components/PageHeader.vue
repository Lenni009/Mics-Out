<script setup lang="ts">
import logo from '~/assets/Logo.svg?no-inline';
</script>

<template>
  <header class="header container">
    <div class="header-left">
      <NuxtLink href="/">
        <h1
          aria-label="Mic's Out"
          class="m-0 heading-wrapper"
          id="main-heading"
        >
          <img
            :src="logo"
            alt="Mic's Out Logo"
            aria-labelledby="main-heading"
            class="main-title"
          />
        </h1>
      </NuxtLink>
    </div>

    <div class="header-right">
      <div class="nav-links">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/stream">Stream</NuxtLink>
        <NuxtLink to="/story">Story</NuxtLink>
        <NuxtLink to="/about">Über uns</NuxtLink>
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

.router-link-active {
  text-decoration: underline solid var(--primary-color) 2px;
  text-underline-offset: 0.25rem;
}

.heading-wrapper {
  display: flex;

  .main-title {
    width: 65px;
  }
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
}
</style>
