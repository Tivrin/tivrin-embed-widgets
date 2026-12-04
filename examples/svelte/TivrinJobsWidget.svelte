<script lang="ts">
  export let topic: string = "remote";
  export let role: string = "";
  export let company: string = "";
  export let city: string = "";
  export let campus: string = "";
  export let limit: number = 8;
  export let theme: "dark" | "light" = "dark";
  export let title: string = "Live Verified Openings";
  export let height: number = 480;

  $: src = (() => {
    const q = new URLSearchParams({ topic, theme, limit: String(limit), title });
    if (role) q.set("role", role);
    if (company) q.set("company", company);
    if (city) q.set("city", city);
    if (campus) q.set("campus", campus);
    return `https://tivrin.com/widgets/frame?${q.toString()}`;
  })();
</script>

<div class="tivrin-svelte-widget">
  <iframe
    {src}
    title="{title} — Tivrin"
    loading="lazy"
    style="width:100%;min-height:{height}px;border:0;border-radius:20px;"
  />
  <p style="margin-top:8px;font-size:12px;">
    <a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">
      Jobs powered by Tivrin
    </a>
  </p>
</div>
