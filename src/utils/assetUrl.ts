/** Resolve "./images/..." against the site base so assets load on nested routes. */
export const assetUrl = (path: string) =>
  path.replace(/^\.\//, import.meta.env.BASE_URL);
