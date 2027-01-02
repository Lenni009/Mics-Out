<script setup lang="ts">
import logoUrl from '../assets/Logo.svg?no-inline';
</script>

<template>
  <CorkBackground>
    <main class="container story-wrapper">
      <PostIt>
        <h2 class="m-0">Die Story</h2>
      </PostIt>
      <div hydrate-never>
        <PostIt>
          <div class="story-card-wrapper">
            <img
              :src="logoUrl"
              class="logo"
              alt="Mic's Out Logo"
            />
            <div class="story-card-text">
              <p class="m-0">
                Bei Mic's Out erwartet euch kein gewöhnliches Theaterstück, sondern ein spannender Kriminalfall, bei dem
                ihr nicht einfach nur zuschaut, sondern selbst Teil der Ermittlungen werdet.
              </p>
              <p class="m-0">
                Ein Kommissar führt euch durch dne Fall, verhört die Verdächtigen und sammelt Hinweise.
                <br />
                Doch er braucht eure Hilfe!
                <br />
                Durch Abstimmungen entscheidet ihr, welche Personen und Spuren als nächstes genauer unter die Lupe
                genommen werden.
              </p>
              <p class="m-0">
                Verfolgt Verhöre, erlebt szenische Rückblenden und löst kleine Rätsel, um der Wahrheit Stück für Stück
                näherzukommen.
                <br />
                Ob live im Theater der Jungen Welt oder von Zu Hause im Stream, eure Entscheidungen beeinflussen den
                Verlauf der Ermittlungen.
              </p>
            </div>
          </div>
        </PostIt>
      </div>
      <ProfileCarousel />
    </main>
  </CorkBackground>
</template>

<style scoped>
.story-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.story-card-wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;

  .logo {
    width: 40%;
    max-width: 400px;
    min-width: min(100%, 200px);
  }

  .story-card-text {
    background-color: var(--primary-color);
    padding: 1rem;
    display: flex;
    gap: 1rem;
    flex-direction: column;
    color: var(--light-color);
  }

  & > * {
    flex: 1;
  }
}
</style>
