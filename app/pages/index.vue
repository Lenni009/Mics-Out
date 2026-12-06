<template>
  <main>
    <section class="initial">
      <PageHero />
      <EventDetails />
    </section>
    <Description />
    <Socials />
    <Partners />
  </main>
  <hr />
</template>

<style scoped>
.initial {
  display: flex;
  flex-direction: column;
  max-height: 80svb;

  & > * {
    flex: 1;
  }
}
</style>
