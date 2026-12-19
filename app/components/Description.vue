<template>
  <section class="description container">
    <div class="description-left">
      <h2 class="description-heading m-0">Hinter den Kulissen</h2>
    </div>
    <div class="description-right">
      <p class="description-subheading m-0">Es wird die letzte Show!</p>
      <p>
        Euch erwartet ein interaktiver Krimi mit einer einzigartigen Story und zielführenden Rätseln. Überführt mit uns
        den Täter online oder im Theater der Jungen Welt und werdet Teil von Mic's Out!
      </p>
      <div class="separator-wrapper">
        <hr class="separator" />
      </div>
      <p class="credit m-0">Produziert von Studierenden der HTWK Leipzig</p>
    </div>
  </section>
</template>

<style scoped>
.description {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  & > * {
    min-width: 200px;
  }
}

.description-left {
  flex: 0.75;

  .description-heading {
    font-size: 3rem;
    font-weight: var(--heading-weight);
    color: var(--primary-color);
  }
}

.description-right {
  font-weight: 550;
  flex: 1;

  .description-subheading {
    font-size: 1.5rem;
  }

  .separator-wrapper {
    width: 25%;

    .separator {
      color: var(--primary-color);
    }
  }

  .credit {
    font-size: 0.85rem;
  }
}
</style>
