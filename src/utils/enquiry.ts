import { site } from "../data/content";
import { formatPrice } from "../data/packages";
import type { TourPackage } from "../types";

export type RateType = "land" | "flights" | "couple";

export interface Enquiry {
  item: TourPackage;
  rate: RateType;
  date: string;
  travellers: string;
  customise: boolean;
  requests: string;
}

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const generalEnquiryUrl = whatsappUrl(
  "Hi TrippyGo! I'd love to plan a trip.",
);

export const rateFor = (item: TourPackage, rate: RateType) => {
  if (rate === "couple") return item.coupleStartingPrice ?? null;
  if (rate === "flights") return item.flightIncludedPrice ?? item.price;
  return item.price;
};

export const rateUnit = (rate: RateType) =>
  rate === "couple" ? "for two" : "per person";

/** Per-person total for the group, or null when the site cannot state one. */
export const estimateTotal = (
  item: TourPackage,
  rate: RateType,
  travellers: string,
) => {
  const price = rateFor(item, rate);
  const count = Number(travellers);
  if (price == null || rate === "couple" || !Number.isInteger(count))
    return null;
  return price * count;
};

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const enquiryMessage = ({
  item,
  rate,
  date,
  travellers,
  customise,
  requests,
}: Enquiry) => {
  const price = rateFor(item, rate);
  return [
    `Hi TrippyGo! I'm interested in "${item.title}" (${item.destination}, ${item.days} days / ${item.nights} nights).`,
    `Travellers: ${travellers}`,
    `Preferred departure: ${date ? formatDate(date) : "Flexible"}`,
    `Starting price: ${formatPrice(price)}${price == null ? "" : ` ${rateUnit(rate)}`}`,
    item.flightIncludedPrice != null &&
      rate !== "couple" &&
      `Flights: ${rate === "flights" ? "Included" : "Not included"}`,
    customise &&
      `Requested changes: ${requests.trim() || "Please help me personalise this trip."}`,
    customise
      ? "Please share the revised itinerary and price for these changes."
      : "Please confirm availability and booking details.",
  ]
    .filter(Boolean)
    .join("\n");
};
