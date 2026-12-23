const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path so links work at a domain root or under /website. */
export const href = (path: string) => `${base}/${path.replace(/^\//, '')}`;
