<template>
  <div>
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
  </div>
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
