import React, { useEffect, useRef } from "react";

export type TivrinTopic = "remote" | "tech" | "ai-ml" | "finance" | "freshers" | "internships" | "gulf" | "global";

export interface TivrinJobsWidgetProps {
  topic?: TivrinTopic;
  role?: string;
  company?: string;
  city?: string;
  campus?: string;
  remote?: boolean;
  limit?: number;
  theme?: "dark" | "light" | "auto";
  mode?: "shadow" | "iframe";
  title?: string;
  height?: number;
  className?: string;
}

/**
 * Drop-in React 18/19 component for embedding Tivrin's live job board.
 * Supports isolated Shadow DOM rendering (zero CSS conflicts) or iframe mode.
 */
export function TivrinJobsWidget({
  topic = "remote",
  role,
  company,
  city,
  campus,
  remote,
  limit = 8,
  theme = "dark",
  mode = "shadow",
  title = "Live Verified Openings",
  height = 480,
  className,
}: TivrinJobsWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode === "iframe" || !containerRef.current) return;
    const el = containerRef.current;
    el.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://tivrin.com/api/widget/embed.js";
    script.async = true;
    if (topic) script.setAttribute("data-topic", topic);
    if (role) script.setAttribute("data-role", role);
    if (company) script.setAttribute("data-company", company);
    if (city) script.setAttribute("data-city", city);
    if (campus) script.setAttribute("data-campus", campus);
    if (remote) script.setAttribute("data-remote", "1");
    script.setAttribute("data-limit", String(limit));
    script.setAttribute("data-theme", theme);
    script.setAttribute("data-title", title);
    el.appendChild(script);
  }, [topic, role, company, city, campus, remote, limit, theme, mode, title]);

  if (mode === "iframe") {
    const params = new URLSearchParams({ topic, theme: theme === "light" ? "light" : "dark", limit: String(limit), title });
    if (role) params.set("role", role);
    if (company) params.set("company", company);
    if (city) params.set("city", city);
    if (campus) params.set("campus", campus);
    if (remote) params.set("remote", "1");

    return (
      <div className={className}>
        <iframe
          src={`https://tivrin.com/widgets/frame?${params.toString()}`}
          title={`${title} — Tivrin`}
          loading="lazy"
          style={{ width: "100%", minHeight: `${height}px`, border: 0, borderRadius: "20px" }}
        />
        <p style={{ marginTop: 8, fontSize: 12 }}>
          <a href="https://tivrin.com/widgets" rel="nofollow noopener" target="_blank">
            Jobs powered by Tivrin
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div ref={containerRef} />
      <noscript>
        <a href="https://tivrin.com/jobs" rel="nofollow noopener" target="_blank">
          Jobs powered by Tivrin
        </a>
      </noscript>
    </div>
  );
}

export interface TivrinHiringBadgeProps {
  companySlug: string;
  theme?: "dark" | "light";
  height?: number;
}

/**
 * Live employer "Hiring on Tivrin" SVG badge synced directly from open role counts.
 */
export function TivrinHiringBadge({ companySlug, theme = "dark", height = 44 }: TivrinHiringBadgeProps) {
  const safeSlug = encodeURIComponent(companySlug);
  return (
    <a href={`https://tivrin.com/careers/${safeSlug}`} rel="nofollow noopener" target="_blank">
      <img
        src={`https://tivrin.com/api/badge/hiring/${safeSlug}?theme=${theme}`}
        alt="Hiring on Tivrin"
        height={height}
      />
    </a>
  );
}
