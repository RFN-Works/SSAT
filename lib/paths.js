// Path helper for deployments under a sub-path (GitHub Pages project sites
// serve at https://<user>.github.io/<repo>/). NEXT_PUBLIC_BASE_PATH is set
// only by .github/workflows/deploy.yml; on root domains (Hostinger, Vercel)
// it stays empty and asset() returns the plain path — no code change needed
// when moving hosts later.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (path) => `${basePath}${path}`;
