import Script from "next/script";

/**
 * Next.js App Router (Server Component) example embedding:
 *   1. Shadow DOM Live Jobs Board via next/script
 *   2. Employer "Hiring on Tivrin" live SVG badge
 */
export default function JobsBoardPage() {
  return (
    <main style={{ maxWidth: 920, margin: "0 auto", padding: "40px 20px" }}>
      <h1>Open Roles</h1>

      {/* 1. Shadow DOM Widget container + async embed script */}
      <div
        data-tivrin-widget=""
        data-topic="tech"
        data-theme="auto"
        data-limit="10"
        data-title="Live Engineering Openings"
      />
      <Script src="https://tivrin.com/api/widget/embed.js" strategy="afterInteractive" />

      <p style={{ marginTop: 12, fontSize: 12 }}>
        <a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">
          Jobs powered by Tivrin
        </a>
      </p>

      {/* 2. Live Employer Hiring Badge */}
      <div style={{ marginTop: 32 }}>
        <a href="https://tivrin.com/careers/accenture-53" rel="nofollow noopener" target="_blank">
          <img
            src="https://tivrin.com/api/badge/hiring/accenture-53?theme=dark"
            alt="Hiring on Tivrin"
            height={44}
          />
        </a>
      </div>
    </main>
  );
}
