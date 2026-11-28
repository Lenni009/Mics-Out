<template>
  <div class="container">
    <PostIt>
      <h1>Livestream</h1>
    </PostIt>
    <PostIt>
      <div class="stream-components">
        <div class="stream">
          <iframe
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            src="https://www.youtube.com/embed/erg2bCBXs-4?si=p6svYk5pueJrmtR0&amp;controls=1&amp;autoplay=1&amp;loop=1&amp;mute=1&amp;playlist=erg2bCBXs-4"
            title="YouTube Video Player"
            allowfullscreen
          ></iframe>
        </div>
        <div class="chat">
          <iframe
            referrerpolicy="strict-origin-when-cross-origin"
            src="https://www.youtube.com/live_chat?v=erg2bCBXs-4&amp;embed_domain=micsout.de"
            title="YouTube Live Chat"
          ></iframe>
        </div>
      </div>
      <div class="interaction">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, porro mollitia. Odio nemo officia iste nihil,
        non unde, eveniet ullam, cum doloribus placeat quo praesentium sapiente. Hic cupiditate officiis modi?
      </div>
    </PostIt>
  </div>
</template>

<style scoped>
.stream-components {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-block-end: 1rem;
}
</style>
