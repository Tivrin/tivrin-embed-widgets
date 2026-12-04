# No-Code Embeds: Notion, Webflow, Framer, Ghost & WordPress

Embed a live auto-updating job board or live employer Hiring SVG Badge in under 30 seconds — zero code build step required.

---

## 1. Notion (`/embed`)

1. Type `/embed` on any Notion page (campus placement board, community hub, portfolio, or careers wiki).
2. Paste any Tivrin frame URL:
   - **Remote Worldwide:** `https://tivrin.com/widgets/frame?topic=remote&theme=dark&limit=8`
   - **AI / ML & Data:** `https://tivrin.com/widgets/frame?topic=ai-ml&theme=dark&limit=8`
   - **Internships:** `https://tivrin.com/widgets/frame?topic=internships&theme=light&limit=8`
   - **Finance & Consulting:** `https://tivrin.com/widgets/frame?topic=finance&theme=light&limit=8`
   - **UAE & GCC:** `https://tivrin.com/widgets/frame?topic=gulf&theme=dark&limit=8`
   - **Company Careers Page:** `https://tivrin.com/widgets/frame?company=<your-company-slug>&theme=light&limit=10`
3. Click **Embed link** and resize the card height.

---

## 2. Webflow (Custom Code Embed Element)

Drag an **Embed** element onto your canvas and paste:

```html
<script
  async
  src="https://tivrin.com/api/widget/embed.js"
  data-topic="remote"
  data-theme="dark"
  data-limit="8"
  data-title="Live Verified Openings"
></script>
<p style="font-size:12px;margin-top:8px;">
  <a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">Jobs powered by Tivrin</a>
</p>
```

---

## 3. Framer (Embed Component)

1. Insert **Utilities -> Embed**.
2. Choose **URL** and paste `https://tivrin.com/widgets/frame?topic=tech&theme=dark&limit=8`, OR choose **HTML** and paste the Webflow `<script>` snippet above.

---

## 4. Ghost / WordPress / Substack / Markdown README

### WordPress / Ghost (Custom HTML Block)
Paste either the one-line `<script>` snippet above or the **Hiring on Tivrin** SVG badge:

```html
<a href="https://tivrin.com/careers/your-company-slug" rel="nofollow noopener" target="_blank">
  <img src="https://tivrin.com/api/badge/hiring/your-company-slug?theme=dark" alt="Hiring on Tivrin" height="44" />
</a>
```

### GitHub README / Markdown Badge
```markdown
[![Hiring on Tivrin](https://tivrin.com/api/badge/hiring/your-company-slug?theme=dark)](https://tivrin.com/careers/your-company-slug)
```
