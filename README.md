<div align="center">

<a href="https://tivrin.com/widgets">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-white-2400.png" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-2400.png" />
    <img alt="Tivrin Embeddable Widgets & Hiring Badges" src="https://raw.githubusercontent.com/tivrin/.github/main/profile/assets/tivrin-logo-on-ink-2400.png" width="220" />
  </picture>
</a>

# Tivrin Embeddable Job Board Widgets & Hiring Badges

**Drop-in HTML, React, Next.js, Vue, Svelte, Webflow, Framer & Notion templates for embedding live verified job boards and real-time SVG Hiring Badges.**

Add a zero-maintenance, auto-updating job board to any university placement page, developer community, newsletter, or company careers site — powered by [**Tivrin**](https://tivrin.com) (**500,000+ verified direct-employer roles across 34,000+ employers in 28 global markets**).

<p>
  <a href="https://github.com/Tivrin/tivrin-embed-widgets/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Tivrin/tivrin-embed-widgets/ci.yml?label=Templates%20CI&style=for-the-badge" alt="CI Status" /></a>
  <a href="https://tivrin.com/widgets"><img src="https://img.shields.io/badge/Live_Widget_Builder-tivrin.com%2Fwidgets-111111?style=for-the-badge&logoColor=FACC15" alt="Widget Builder" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge" alt="MIT License" /></a>
</p>

</div>

---

## 10-Second Copy-Paste Embed (Isolated Shadow DOM)

Zero CSS collisions with your host site. Paste this anywhere in your HTML:

```html
<script
  async
  src="https://tivrin.com/api/widget/embed.js"
  data-topic="remote"
  data-theme="dark"
  data-limit="8"
  data-title="Live Remote Openings"
></script>
<p><a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">Jobs powered by Tivrin</a></p>
```

> **SEO & Link Best Practice:** Every embed snippet in this repository uses `rel="nofollow noopener"` with clean branded attribution (`Jobs powered by Tivrin`) and zero visible query-string clutter.

---

## Live Employer "Hiring on Tivrin" SVG Badge

Display your company's real-time open role count on GitHub READMEs, company sites, or Notion pages (dark & light themes):

<p align="center">
  <a href="https://tivrin.com/companies" rel="nofollow noopener"><img src="https://tivrin.com/api/badge/hiring/accenture-53?theme=dark" alt="Hiring on Tivrin (Dark)" height="44" /></a>
  &nbsp;
  <a href="https://tivrin.com/companies" rel="nofollow noopener"><img src="https://tivrin.com/api/badge/hiring/accenture-53?theme=light" alt="Hiring on Tivrin (Light)" height="44" /></a>
</p>

```html
<a href="https://tivrin.com/careers/your-company-slug" rel="nofollow noopener" target="_blank">
  <img src="https://tivrin.com/api/badge/hiring/your-company-slug?theme=dark" alt="Hiring on Tivrin" height="44" />
</a>
```

---

## Included Framework & Platform Examples

| Platform / Framework | Example File | Highlights |
| :--- | :--- | :--- |
| **Vanilla HTML** | [`examples/html/index.html`](examples/html/index.html) | Zero-build interactive demo: Shadow DOM widget, iframe embed, and dark/light Hiring SVG badges |
| **React 18 / 19 (TSX)** | [`examples/react/TivrinJobsWidget.tsx`](examples/react/TivrinJobsWidget.tsx) | Typed `<TivrinJobsWidget />` (Shadow DOM + iframe modes) & `<TivrinHiringBadge />` |
| **Next.js (App Router)** | [`examples/nextjs/app/jobs-board/page.tsx`](examples/nextjs/app/jobs-board/page.tsx) | Server Component using `next/script` (`afterInteractive`) + `[data-tivrin-widget]` mount |
| **Vue 3 (SFC)** | [`examples/vue/TivrinJobsWidget.vue`](examples/vue/TivrinJobsWidget.vue) | Composition API `<script setup lang="ts">` component |
| **Svelte 4 / 5** | [`examples/svelte/TivrinJobsWidget.svelte`](examples/svelte/TivrinJobsWidget.svelte) | Reactive Svelte embed component |
| **Notion, Webflow, Framer, Ghost, WP** | [`examples/notion-webflow-framer/README.md`](examples/notion-webflow-framer/README.md) | Direct `/embed` URLs and custom HTML block snippets |

---

## Supported Filter Attributes & Query Parameters

| Attribute (`embed.js`) | Query Param (`frame`) | Values / Examples |
| :--- | :--- | :--- |
| `data-topic` | `topic` | `remote`, `tech`, `ai-ml`, `finance`, `freshers`, `internships`, `gulf`, `global` |
| `data-role` | `role` | Keyword filter (e.g. `software`, `data`, `audit`, `product`) |
| `data-company` | `company` | Company slug or name |
| `data-city` | `city` | City filter (e.g. `Dubai`, `London`, `Bengaluru`, `New York`) |
| `data-campus` | `campus` | Campus / university portal slug |
| `data-remote` | `remote` | `1` to restrict to remote roles |
| `data-limit` | `limit` | Number of jobs displayed (`1`–`20`, default `8`) |
| `data-theme` | `theme` | `dark`, `light`, or `auto` (`embed.js` respects OS color scheme) |
| `data-mode` | — | `shadow` (default isolated Shadow DOM) or `iframe` |
| `data-title` | `title` | Custom header title |

---

## For Hiring Teams & Staffing Agencies

- [**AI Job Description & Scorecard Generator**](https://tivrin.com/tools/jd-generator) — Generate a structured JD, hiring rubric, and instant 20-second job post link.
- [**Hiring Cost & ROI Calculator**](https://tivrin.com/tools/hiring-cost-calculator) — Compare traditional recruiting fees against AI-screened hiring workflows.
- [**Staffing Agency Pro**](https://tivrin.com/agencies) — Share zero-login client shortlists and run multi-client hiring pipelines.
- [**Hiring Autopilot for Employers**](https://tivrin.com/employers) — Bot Shield verification, live candidate preview, and 25 AI screens per role.
- [**Embeddable Job Widgets & Hiring Badges**](https://tivrin.com/widgets) · [**Tivrin on GitHub**](https://tivrin.com/go/github)

---

## Interactive Widget Builder & Ecosystem

- **Interactive Visual Builder:** [tivrin.com/widgets](https://tivrin.com/widgets) · **2026 Hiring Pulse Report:** [tivrin.com/reports/hiring-pulse-2026](https://tivrin.com/reports/hiring-pulse-2026)
- **Public Zero-Auth MCP Endpoint:** [`https://tivrin.com/mcp/public`](https://tivrin.com/mcp/public) · **Official MCP Server:** [`Tivrin/tivrin-mcp-server`](https://github.com/Tivrin/tivrin-mcp-server)
- **Live Discord / Slack / Telegram Alert Bot:** [`Tivrin/tivrin-job-alerts-bot`](https://github.com/Tivrin/tivrin-job-alerts-bot)
- **1-Click Auto-Apply Extension & Apps:** [Browser Extension (Chrome, Edge, Firefox, Opera)](https://tivrin.com/extension) · [Download Desktop & Mobile Apps](https://tivrin.com/download) · [Chrome Web Store](https://chromewebstore.google.com/detail/ai-job-copilot-by-tivrin/lgbahmiopiikenffpkiddgokmfojeljo)


## Tivrin Live Tools & Feeds (`500,000+` Verified Roles · `28` Markets)

- **100%-Remote Global Jobs XML Feed (`10,700+` roles):** [`https://tivrin.com/feeds/generic-remote.xml`](https://tivrin.com/feeds/generic-remote.xml)
- **Global Visa Sponsor & Eligibility Checker:** [tivrin.com/tools/visa-checker](https://tivrin.com/tools/visa-checker)
- **ATS Resume vs JD Match:** [tivrin.com/tools/jd-match](https://tivrin.com/tools/jd-match)
- **Global Offer Compare:** [tivrin.com/tools/offer-compare](https://tivrin.com/tools/offer-compare)
- **ATS Resume Score:** [tivrin.com/tools/resume-score](https://tivrin.com/tools/resume-score)
- **MCP Server (`tivrin-mcp-server 1.3.1`, 9 Tools):** [Connector Docs](https://tivrin.com/connector) (`npx -y github:Tivrin/tivrin-mcp-server` or `https://tivrin.com/mcp/public`)

MIT License © 2026 [Tivrin](https://tivrin.com)
