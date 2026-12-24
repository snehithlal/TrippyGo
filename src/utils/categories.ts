import type { TourPackage } from "../types";

export const ALL = "All trips";

export const categorySlug = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "-");

export const categoryPath = (name: string) =>
  name === ALL
    ? "/packages"
    : `/packages/${encodeURIComponent(categorySlug(name))}`;

export const matchesCategory = (item: TourPackage, category: string) => {
  const name = category.toLowerCase();
  if (name === ALL.toLowerCase()) return true;
  if (name === "india" || name === "international")
    return (item.region ?? "India").toLowerCase() === name;
  if (name === "couples") return item.forCouples === true;
  return [item.category, ...(item.tags ?? [])].some(
    (value) => value.trim().toLowerCase() === name,
  );
};

export const listCategories = (items: TourPackage[]) => {
  const names = new Map<string, string>();
  [
    ALL,
    "India",
    "International",
    ...items.map((item) => item.category),
    ...items.flatMap((item) => item.tags ?? []),
    "Couples",
  ]
    .map((name) => name.trim())
    .filter(Boolean)
    .forEach((name) => {
      if (!names.has(name.toLowerCase())) names.set(name.toLowerCase(), name);
    });
  return [...names.values()].filter((name) =>
    items.some((item) => matchesCategory(item, name)),
  );
};
