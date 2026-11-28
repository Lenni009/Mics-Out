<template>
  <div class="container stream-wrapper">
    <PostIt>
      <h2 class="m-0 text-center">Livestream</h2>
    </PostIt>
    <PostIt>
      <div class="stream-components">
        <YouTubeEmbed
          class="stream"
          src="https://www.youtube.com/embed/erg2bCBXs-4?si=p6svYk5pueJrmtR0&amp;controls=1&amp;autoplay=1&amp;loop=1&amp;mute=1&amp;playlist=erg2bCBXs-4"
        />
        <iframe
          class="chat"
          referrerpolicy="strict-origin-when-cross-origin"
          src="https://www.youtube.com/live_chat?v=erg2bCBXs-4&amp;embed_domain=micsout.de"
          title="YouTube Live Chat"
        ></iframe>
      </div>
      <div class="interaction">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, porro mollitia. Odio nemo officia iste nihil,
        non unde, eveniet ullam, cum doloribus placeat quo praesentium sapiente. Hic cupiditate officiis modi?
      </div>
    </PostIt>
  </div>
</template>

<style scoped>
/* TODO: remove this background when the background image is available */
.container {
  background-color: white;
}

.stream-wrapper {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  .stream-components {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-block-end: 1rem;

    .stream {
      flex: 1;
    }

    .chat {
      flex: 0.25;
    }
  }
}
</style>
