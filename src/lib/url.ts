/** Prefixes a public-folder path with the deploy base ("/" or "/repo-name/"), set via VITE_BASE_PATH. */
export const assetUrl = (path: string): string => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
