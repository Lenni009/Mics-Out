<script setup lang="ts">
import logo from '~/assets/Logo.svg?no-inline';

const isMenuOpen = ref(false);

const closeMenu = () => {
  isMenuOpen.value = false;
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
};

useEventListener('keydown', handleKeydown);
</script>

<template>
  <header class="header container">
    <div class="header-left">
      <NuxtLink
        href="/"
        @click="closeMenu"
      >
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

    <!-- Desktop navigation -->
    <div class="header-right desktop-nav">
      <nav
        class="nav-links"
        aria-label="Main navigation"
      >
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/stream">Stream</NuxtLink>
        <NuxtLink to="/story">Story</NuxtLink>
        <NuxtLink to="/about">Über uns</NuxtLink>
      </nav>

      <TicketButton
        background-color="var(--primary-color)"
        color="var(--light-color)"
        hover-background="var(--primary-color-hover)"
        hover-color="var(--light-color)"
      />
    </div>

    <!-- Mobile menu button -->
    <button
      :aria-expanded="isMenuOpen"
      :aria-label="isMenuOpen ? 'Menü schließen' : 'Menü öffnen'"
      aria-controls="mobile-navigation"
      class="menu-toggle"
      type="button"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span
        v-for="n in 3"
        :key="n"
        :class="{ open: isMenuOpen }"
      ></span>
    </button>

    <!-- Mobile navigation -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        class="mobile-nav"
        id="mobile-navigation"
      >
        <nav
          aria-label="Mobile navigation"
          class="mobile-nav-links"
        >
          <NuxtLink
            to="/"
            @click="closeMenu"
            >Home</NuxtLink
          >
          <NuxtLink
            to="/stream"
            @click="closeMenu"
            >Stream</NuxtLink
          >
          <NuxtLink
            to="/story"
            @click="closeMenu"
            >Story</NuxtLink
          >
          <NuxtLink
            to="/about"
            @click="closeMenu"
            >Über uns</NuxtLink
          >
        </nav>

        <TicketButton
          background-color="var(--primary-color)"
          color="var(--light-color)"
          hover-background="var(--primary-color-hover)"
          hover-color="var(--light-color)"
        />
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  --padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: var(--padding);
  position: relative;

  &:has(.mobile-nav) {
    padding-block-end: 0;
    margin-block-end: var(--padding);
  }
}

.heading-wrapper,
.header-right,
.nav-links {
  display: flex;
  align-items: center;
}

.header-right {
  gap: 0.5rem;
}

.nav-links > *,
.mobile-nav-links > * {
  color: var(--dark-color);
  text-decoration: none;
  transition: background-color var(--transition-duration);
}

.nav-links > * {
  padding: 1rem;
}

.nav-links > *:hover,
.mobile-nav-links > *:hover {
  background-color: var(--light-color-hover);
}

.router-link-active {
  text-decoration: underline solid var(--primary-color) 2px;
  text-underline-offset: 0.25rem;
}

.main-title {
  width: 65px;
  position: relative;
  z-index: 2;
}

/* Mobile menu toggle */
.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  padding: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.menu-toggle span {
  width: 25px;
  height: 2px;
  background-color: var(--dark-color);
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
}

.menu-toggle span:nth-child(1).open {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle span:nth-child(2).open {
  opacity: 0;
}

.menu-toggle span:nth-child(3).open {
  transform: translateY(-7px) rotate(-45deg);
}

/* Mobile navigation */
.mobile-nav {
  display: none;
}

@media (max-width: 767px) {
  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .mobile-nav {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 1rem;
    padding-block-start: 0;
    background-color: var(--light-color);
    box-shadow: 0 8px 20px alpha(from var(--dark-color) / 10%);
    z-index: 1;
  }

  .mobile-nav-links {
    display: flex;
    flex-direction: column;
  }

  .mobile-nav-links > * {
    padding: 1rem;
  }
}

/* Dropdown animation */
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active,
  .menu-toggle span {
    transition: none;
  }
}
</style>
