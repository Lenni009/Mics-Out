<template>
  <main>
    <div class="initial">
      <PageHero class="hero" />
      <EventDetails />
    </div>
    <Description />
    <Socials />
    <Sponsors />
  </main>
</template>

<style scoped>
.initial {
  display: flex;
  flex-direction: column;
  height: 80svb;

  .hero {
    flex: 1;
  }
}
</style>
