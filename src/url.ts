// Internal links must carry the GitHub Pages `base` (astro.config.mjs).
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
