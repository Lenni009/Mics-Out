<template>
  <section class="socials">
    <div class="socials-left">
      <h2 class="socials-heading">Die Show geht im Feed weiter</h2>
      <p>Auf unseren Socials bekommt ihr Backstage-Einblicke, Vorstellungen der Charaktere und mehr zu sehen.</p>
    </div>
    <div class="socials-right">
      <article>
        <img
          src=""
          alt=""
        />
        <h3>Backstage</h3>
        <p>Beitrag einsetzen</p>
      </article>
      <article>
        <img
          src=""
          alt=""
        />
        <h3>Show-Momente</h3>
        <p>Beitrag einsetzen</p>
      </article>
      <article>
        <div>
          <a href="https://youtube.com">
            <Icon name="bi:youtube" />
            <span>YouTube</span>
          </a>
          <a href="https://youtube.com">
            <Icon name="bi:instagram" />
            <span>Instagram</span>
          </a>
        </div>
        <p>Unsere Socials</p>
        <p>Folgt uns und bleibt dran</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.socials {
  background-color: var(--primary-color);
  color: var(--light-color);
  display: flex;
  gap: 1rem;
}

.socials-heading {
  font-size: 2rem;
  font-weight: var(--heading-weight);
}

.socials-left {
  flex: .5;
}

.socials-right {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
