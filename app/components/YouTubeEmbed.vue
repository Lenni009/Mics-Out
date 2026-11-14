<script setup lang="ts">
import { z } from 'zod';

const props = defineProps<{
  src: string;
}>();

const id = computed(() => {
  const url = URL.parse(props.src);
  const searchParams = new URLSearchParams(url?.search);
  const videoId = searchParams.get('v');
  const lastUrlItem = url?.pathname.split('/').findLast(Boolean);
  return videoId ?? lastUrlItem ?? '';
});
const link = computed(() => `https://www.youtube.com/embed/${id.value}`);

const ytObjSchema = z.object({
  title: z.string(),
});

const { data: jsonData } = await useFetch(`https://www.youtube.com/oembed?url=https://youtu.be/${id.value}`);
const title = computed(() => (ytObjSchema.validate(jsonData.value) ? jsonData.value.title : ''));
</script>

<template>
  <div class="youtube">
    <iframe
      :src="link"
      :title
      loading="lazy"
      allowfullscreen
    ></iframe>
  </div>
</template>

<style scoped>
.youtube,
.youtube iframe {
  margin-block-start: 1rem;
  width: 100%;
  aspect-ratio: 16/9;
  border: none;
}
</style>
