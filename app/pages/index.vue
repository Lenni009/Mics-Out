<template>
  <main hydrate-never>
    <section class="initial">
      <PageHero />
      <EventDetails />
    </section>
    <Description />
    <Socials />
    <Partners />
  </main>
  <hr hydrate-never />
</template>

<style scoped>
.initial {
  display: flex;
  flex-direction: column;

  & > * {
    flex: 1;
  }
}
</style>
