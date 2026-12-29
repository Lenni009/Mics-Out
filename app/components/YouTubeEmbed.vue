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
const link = computed(() => `https://www.youtube.com/embed/${id.value}?autoplay=1&mute=1`);

const ytObjSchema = z.object({
  title: z.string(),
});

const { data: jsonData } = await useFetch(`https://www.youtube.com/oembed?url=https://youtu.be/${id.value}`);
const title = computed(() => ytObjSchema.safeParse(jsonData.value).data?.title ?? "Mic's Out Stream");
</script>

<template>
  <iframe
    :src="link"
    :title
    allowfullscreen
  ></iframe>
</template>
