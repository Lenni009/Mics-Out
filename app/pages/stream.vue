<template>
  <CorkBackground>
    <main class="container stream-wrapper">
      <PostIt>
        <h2 class="m-0 text-center">Livestream</h2>
      </PostIt>
      <PostIt class="full-width">
        <div
          class="stream-container"
          hydrate-never
        >
          <div class="stream">
            <YouTubeEmbed src="https://www.youtube.com/embed/erg2bCBXs-4" />
          </div>

          <div class="chat">
            <iframe
              referrerpolicy="strict-origin-when-cross-origin"
              src="https://www.youtube.com/live_chat?v=erg2bCBXs-4&embed_domain=micsout.de"
              title="YouTube Live Chat"
            ></iframe>
          </div>
        </div>
      </PostIt>
      <PostIt class="full-width">
        <Interaction />
      </PostIt>
    </main>
  </CorkBackground>
</template>

<style scoped>
.stream-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stream-container {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 1rem;
}

.stream {
  aspect-ratio: 16 / 9;
}

.stream,
.chat {
  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
}

@media (max-width: 1000px) {
  .stream-container {
    grid-template-columns: minmax(0, 1fr);
  }

  .chat {
    height: 400px;
  }
}
</style>
