<template>
  <section class="socials-wrapper">
    <div class="container socials">
      <div class="socials-left">
        <h2 class="socials-heading">Die Show geht im Feed weiter</h2>
        <p>Auf unseren Socials bekommt ihr Backstage-Einblicke, Vorstellungen der Charaktere und mehr zu sehen.</p>
      </div>
      <div class="socials-right">
        <div class="social-posts">
          <!-- <SocialPost
            heading="Backstage"
            description="Beitrag einsetzen"
            :img="{ src: '', alt: '' }"
          /> -->
          <!-- <SocialPost
            heading="Show-Momente"
            description="Beitrag einsetzen"
            :img="{ src: '', alt: '' }"
          /> -->
          <SocialPost
            heading="Unsere Socials"
            description="Folgt uns und bleibt dran"
          >
            <div class="socials-list">
              <!-- TODO: reactivate when stream is set up -->
              <!-- <NuxtLink
                href="https://youtube.com"
                target="_blank"
                external
              >
                <Icon
                  class="icon"
                  name="bi:youtube"
                />
                <span>YouTube</span>
              </NuxtLink> -->
              <NuxtLink
                href="https://www.instagram.com/mics.out"
                target="_blank"
                external
              >
                <Icon
                  class="icon"
                  name="bi:instagram"
                />
                <span>Instagram</span>
              </NuxtLink>
            </div>
          </SocialPost>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.socials-wrapper {
  background-color: var(--primary-color);
  color: var(--light-color);

  .socials {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;

    & > * {
      min-width: 200px;
    }
  }
}

.socials-heading {
  font-size: 2rem;
  font-weight: var(--heading-weight);
  margin-block: 0 1.5rem;
}

.socials-left {
  flex: 0.5 1 200px;
}

.socials-right {
  flex: 1 1 400px;
  align-self: center;

  .social-posts {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;

    & > * {
      flex: 1;
      align-self: auto;
    }
  }
}

.socials-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  & > * {
    text-decoration: none;
    color: var(--dark-color);
    display: flex;
    align-items: center;
    gap: 0.25rem;

    .icon {
      color: var(--primary-color);
    }
  }
}
</style>
