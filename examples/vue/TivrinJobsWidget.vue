<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    topic?: string;
    role?: string;
    company?: string;
    city?: string;
    campus?: string;
    limit?: number;
    theme?: "dark" | "light";
    title?: string;
    height?: number;
  }>(),
  {
    topic: "remote",
    limit: 8,
    theme: "dark",
    title: "Live Verified Openings",
    height: 480,
  }
);

const iframeSrc = computed(() => {
  const q = new URLSearchParams({
    topic: props.topic,
    theme: props.theme,
    limit: String(props.limit),
    title: props.title,
  });
  if (props.role) q.set("role", props.role);
  if (props.company) q.set("company", props.company);
  if (props.city) q.set("city", props.city);
  if (props.campus) q.set("campus", props.campus);
  return `https://tivrin.com/widgets/frame?${q.toString()}`;
});
</script>

<template>
  <div class="tivrin-vue-widget">
    <iframe
      :src="iframeSrc"
      :title="`${title} — Tivrin`"
      loading="lazy"
      :style="{ width: '100%', minHeight: `${height}px`, border: 0, borderRadius: '20px' }"
    />
    <p style="margin-top: 8px; font-size: 12px">
      <a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">
        Jobs powered by Tivrin
      </a>
    </p>
  </div>
</template>
