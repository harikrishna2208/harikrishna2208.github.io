import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { seoPlugin } from "./plugins/seo.ts";

/**
 * Normalises the deploy base path so "docs", "/docs" and "/docs/" all become "/docs/".
 * Root deployments ("" or "/") stay "/".
 */
const normaliseBase = (value: string | undefined): string => {
    const trimmed = (value ?? "").trim().replace(/^\/+|\/+$/g, "");
    return trimmed ? `/${trimmed}/` : "/";
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    // VITE_BASE_PATH: "/" for https://user.github.io/, "/repo-name/" for project pages.
    const base = normaliseBase(env.VITE_BASE_PATH);
    const siteUrl = (env.VITE_SITE_URL ?? "").trim().replace(/\/+$/, "");

    const analyticsToken = (env.VITE_CF_BEACON_TOKEN ?? "").trim();

    return {
        base,
        plugins: [react(), tailwindcss(), seoPlugin(siteUrl, base, analyticsToken)],
    };
});
