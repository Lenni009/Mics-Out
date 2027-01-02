<template>
  <CorkBackground>
    <main
      class="container info-wrapper"
      hydrate-never
    >
      <PostIt>
        <h2 class="m-0">Event Infos</h2>
      </PostIt>

      <PostIt>
        <p>
          Löst mit uns am 21. Januar 2027 unseren spannenden Fall bei "Mic's Out", dem interaktiven Krimi! Karten für
          die Veranstaltung im Theater der Jungen Welt gibt es hier:
          <NuxtLink
            class="ticket-link"
            href="https://www.theaterderjungenweltleipzig.de/spielplan/spielplan/detail/mics-out-die-letzte-show"
            target="_blank"
            external
            >https://www.theaterderjungenweltleipzig.de/spielplan/spielplan/detail/mics-out-die-letzte-show</NuxtLink
          >
        </p>
        <p class="m-0 text-bold">Alle Fakten zur Show:</p>
        <ul class="m-0 facts-grid">
          <li><span>Datum:</span><span>21. Januar 2027</span></li>
          <li>
            <span>Ort:</span
            ><NuxtLink
              href="https://www.openstreetmap.org/node/26022810"
              target="_blank"
              external
              >Theater der Jungen Welt, Lindenauer Markt 21, 04177 Leipzig</NuxtLink
            >
          </li>
          <li><span>Uhrzeit:</span><span>19:30 Uhr; Livestream startet 20:00 Uhr</span></li>
          <li><span>Dauer:</span><span>1,5 Stunden</span></li>
          <li><span>Ticketpreis:</span><span>12 € / 9 € ermäßigt</span></li>
        </ul>

        <div class="action-buttons">
          <TicketButton />
          <!-- TODO: reactivate when stream is set up -->
          <!-- <LinkButton
            class="stream-link"
            to="/stream"
            text="Stream"
            icon="bi:youtube"
            color="var(--dark-color)"
            hover-color="var(--dark-color-hover)"
            background-color="var(--accent-color)"
            hover-background="var(--accent-color-hover)"
          /> -->
        </div>
      </PostIt>
    </main>
  </CorkBackground>
</template>

<style scoped>
.ticket-link {
  overflow-wrap: anywhere;
}

.info-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.facts-grid {
  display: grid;
  grid-template-columns: max-content auto;
  gap: 0.25rem 1rem;
  padding: 0.5rem;
  margin-block-end: 1rem;

  & > li {
    grid-column: 1 / -1;

    display: grid;
    grid-template-columns: subgrid;

    & > *:first-child {
      font-weight: bold;
    }
  }
}

.action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
