import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import {
    awards,
    education,
    experience,
    knowledgeTopics,
    profile,
    projects,
    skillGroups,
    summary,
} from "../src/content/index.ts";

const escapeHtml = (value: string): string =>
    value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Serialises JSON-LD safely for embedding inside a <script> tag. */
const jsonForScript = (value: unknown): string => JSON.stringify(value, null, 4).replaceAll("<", "\\u003c");

const buildJsonLd = (canonical: string) => {
    const linkedin = profile.links.find((link) => link.id === "linkedin");
    const github = profile.links.find((link) => link.id === "github");
    const email = profile.links.find((link) => link.id === "email");
    const latest = experience.find((item) => item.current) ?? experience[experience.length - 1];
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.title,
        description: profile.intro,
        ...(canonical ? { url: canonical } : {}),
        ...(email ? { email: email.href.replace("mailto:", "") } : {}),
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
        worksFor: latest
            ? {
                  "@type": "Organization",
                  name: latest.company,
                  ...(latest.organisation
                      ? { parentOrganization: { "@type": "Organization", name: latest.organisation } }
                      : {}),
              }
            : undefined,
        alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
        knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
        sameAs: [linkedin?.href, github?.href].filter(Boolean),
    };
};

/**
 * Static, crawlable HTML snapshot rendered into #root at build time. React replaces it on mount, so
 * crawlers and users without JavaScript still get the name, role, experience, skills and projects.
 */
const buildFallback = (base: string): string => {
    const items = (list: string[]) => list.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("");
    return `<main class="mx-auto max-w-3xl px-6 py-16 text-ink">
    <h1>${escapeHtml(profile.name)} - ${escapeHtml(profile.title)}</h1>
    <p>${escapeHtml(profile.intro)}</p>
    <p><a href="${escapeHtml(base + profile.resume.href)}">${escapeHtml(profile.resume.label)}</a></p>
    <h2>About</h2>
    ${summary.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    <h2>Technical skills</h2>
    ${skillGroups.map((group) => `<h3>${escapeHtml(group.title)}</h3><p>${escapeHtml(group.skills.map((skill) => skill.name).join(", "))}</p>`).join("")}
    <h2>Career journey</h2>
    ${experience
        .map(
            (job) =>
                `<h3>${escapeHtml(job.role)}, ${escapeHtml(job.company)}${job.organisation ? `, ${escapeHtml(job.relation ?? "part of")} ${escapeHtml(job.organisation)}` : ""} (${escapeHtml(job.period)})</h3><ul>${items(job.contributions)}</ul>`,
        )
        .join("")}
    <h2>Selected projects</h2>
    ${projects.map((project) => `<h3>${escapeHtml(project.name)}</h3><p>${escapeHtml(project.summary)}</p>`).join("")}
    <h2>Engineering knowledge</h2>
    ${knowledgeTopics.map((topic) => `<h3>${escapeHtml(topic.title)}</h3><p>${escapeHtml(topic.claim)}</p>`).join("")}
    <h2>Education and recognition</h2>
    <p>${escapeHtml(`${education.degree}, ${education.institution} (${education.period})`)}</p>
    <ul>${items(awards.map((award) => `${award.title}, ${award.issuer}: ${award.reason}`))}</ul>
    <h2>Contact</h2>
    <ul>${profile.links.map((link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`).join("")}</ul>
</main>`;
};

/**
 * - Replaces the SEO placeholders in index.html (canonical/OG URL tags, JSON-LD, static snapshot).
 * - Emits robots.txt and sitemap.xml.
 * Absolute URLs are only written when VITE_SITE_URL is set, so the build never ships a guessed domain.
 */
/**
 * Optional Cloudflare Web Analytics beacon. Emitted only when a token is supplied at build time, so a
 * build without one makes no third-party request. The token is a public site id, not a secret.
 */
const buildAnalytics = (token: string): string =>
    /^[a-zA-Z0-9]+$/.test(token)
        ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${token}"}'></script>`
        : "";

export const seoPlugin = (siteUrl: string, base: string, analyticsToken = ""): Plugin => {
    const canonical = siteUrl ? `${siteUrl}${base}` : "";
    return {
        name: "portfolio-seo",
        transformIndexHtml: {
            order: "post",
            handler(html) {
                const urlTags = canonical
                    ? [
                          `<link rel="canonical" href="${canonical}" />`,
                          `<meta property="og:url" content="${canonical}" />`,
                          `<meta property="og:image" content="${canonical}og-image.png" />`,
                          `<meta name="twitter:image" content="${canonical}og-image.png" />`,
                      ].join("\n        ")
                    : "";
                return html
                    .replace("<!--SEO_URL_TAGS-->", urlTags)
                    .replace("<!--ANALYTICS-->", buildAnalytics(analyticsToken))
                    .replace("<!--SEO_JSONLD-->", jsonForScript(buildJsonLd(canonical)))
                    .replace("<!--SEO_FALLBACK-->", buildFallback(base));
            },
        },
        closeBundle() {
            const outDir = resolve(process.cwd(), "dist");
            mkdirSync(outDir, { recursive: true });
            const robots = ["User-agent: *", "Allow: /", canonical ? `Sitemap: ${canonical}sitemap.xml` : ""]
                .filter(Boolean)
                .join("\n");
            writeFileSync(resolve(outDir, "robots.txt"), `${robots}\n`);
            if (canonical) {
                const today = new Date().toISOString().slice(0, 10);
                writeFileSync(
                    resolve(outDir, "sitemap.xml"),
                    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n    <url>\n        <loc>${canonical}</loc>\n        <lastmod>${today}</lastmod>\n        <priority>1.0</priority>\n    </url>\n</urlset>\n`,
                );
            }
        },
    };
};
