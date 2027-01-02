<script setup lang="ts">
definePageMeta({
  isInfoPage: true,
});
</script>

<template>
  <main
    class="container legal"
    hydrate-never
  >
    <h2>Impressum</h2>

    <section>
      <h3>Postanschrift</h3>

      <div>HTWK Leipzig</div>
      <div>Fachschaftsrat Informatik & Medien</div>
      <div>Postfach 30 11 66</div>
      <div>04251 Leipzig</div>
    </section>

    <section>
      <h3>Für die Webseite verantwortliche Person</h3>

      <p>Lennart Yaguboglu</p>

      <ul>
        <li>
          Email: <a href="mailto:lennart.yaguboglu@stud.htwk-leipzig.de">lennart.yaguboglu@stud.htwk-leipzig.de</a>
        </li>
        <li>
          GitLab:
          <a
            href="https://gitlab.dit.htwk-leipzig.de/studioproduktion-ii-2026-27"
            rel="noopener"
            target="_blank"
            >GitLab Repositories</a
          >
        </li>
      </ul>
    </section>

    <section>
      <h3>Haftungsausschluss</h3>

      <p>
        Die Funktionen der Mic's Out Webseite wurden mit größter Sorgfalt getestet. Es können dennoch Bugs und Fehler
        auftreten. Diese können an die oben angegebenen Kontaktdaten gemeldet werden.
      </p>
    </section>
  </main>

  <hr />

  <footer>
    <a
      href="https://fsrim.htwk-leipzig.de/der-fachschaftsrat"
      rel="noopener"
      target="_blank"
    >
      <img
        alt="Fachschaftsrat Informatik und Medien Logo"
        class="fsr-logo"
        src="../assets/Logo_FSRIM_Transparent.png"
      />
    </a>
  </footer>
</template>

<style scoped>
.fsr-logo {
  margin: 3rem auto;
  display: block;
  width: 500px;
  max-width: 100%;
}

[data-theme='dark'] .fsr-logo {
  filter: invert(1);
}
</style>
