<template>
  <CorkBackground>
    <main class="container info-wrapper">
      <PostIt>
        <h2 class="m-0">Event Infos</h2>
      </PostIt>

      <PostIt>
        <p>
          Löst mit uns am 21. Januar 2027 unseren spannenden Fall bei "Mic's Out", dem interaktiven Krimi! Karten für
          die Veranstaltung im Theater der Jungen Welt gibt es hier: https://example.com!
        </p>
        <p>Alle Fakten zur Show:</p>
        <ul class="data-grid">
          <li><span>Datum:</span><span>21. Januar 2027</span></li>
          <li><span>Ort:</span><span>Theater der Jungen Welt, Lindenauer Markt 21, 04177 Leipzig</span></li>
          <li><span>Uhrzeit:</span><span>19:30 Uhr | Livestream startet 20:00 Uhr</span></li>
          <li><span>Dauer:</span><span>1,5 Stunden</span></li>
          <li><span>Ticketpreis:</span><span>12 € / 9 € ermäßigt (ermäßigt: Studierende, Azubis)</span></li>
        </ul>
      </PostIt>
    </main>
  </CorkBackground>
</template>

<style scoped>
.info-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
