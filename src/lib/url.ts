// Prefix a site-internal path with the configured base, so links work both at
// a domain root and under a project path like /blog/.
export const url = (path = "") =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
