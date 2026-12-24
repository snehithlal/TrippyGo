import { packages } from "./data/packages";
import {
  ALL,
  categoryPath,
  listCategories,
  matchesCategory,
} from "./utils/categories";

export type PageMeta = { title: string; description: string };

export const homeMeta: PageMeta = {
  title: "TrippyGo | India & International Holiday Packages",
  description:
    "Explore curated holiday packages across India and abroad. Discover beach escapes, mountain getaways, and international tours with TrippyGo.",
};

const listingMeta = (category: string): PageMeta => {
  const trips = packages.filter((item) => matchesCategory(item, category));
  const places = [...new Set(trips.map((item) => item.destination))];
  const heading =
    category === ALL ? "All holiday packages" : `${category} holiday packages`;
  return {
    title: `${heading} | TrippyGo`,
    description: `${trips.length} ${trips.length === 1 ? "trip" : "trips"} including ${places.slice(0, 3).join(", ")}. See itineraries and starting prices, then plan yours with TrippyGo.`,
  };
};

/** Every public page that gets its own HTML file and sitemap entry. */
export const publicPages: (PageMeta & { path: string; category?: string })[] = [
  { path: "/", ...homeMeta },
  ...listCategories(packages).map((category) => ({
    path: categoryPath(category),
    category,
    ...listingMeta(category),
  })),
];

export const metaFor = (pathname: string): PageMeta =>
  publicPages.find((page) => page.path === pathname.replace(/(.)\/$/, "$1")) ??
  homeMeta;
