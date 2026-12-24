import { useMemo, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { formatPrice } from "../data/packages";
import type { TourPackage } from "../types";
import { cx } from "../styles";
import { assetUrl } from "../utils/assetUrl";
import { generalEnquiryUrl, rateFor, rateUnit } from "../utils/enquiry";
import PackageDialog from "./PackageDialog";

const HOME_LIMIT = 6;
const ALL = "All trips";

const matchesCategory = (item: TourPackage, category: string) => {
  const name = category.toLowerCase();
  if (name === ALL.toLowerCase()) return true;
  if (name === "india" || name === "international")
    return (item.region ?? "India").toLowerCase() === name;
  if (name === "couples") return item.forCouples === true;
  return [item.category, ...(item.tags ?? [])].some(
    (value) => value.trim().toLowerCase() === name,
  );
};

const listCategories = (items: TourPackage[]) => {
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

type Sort = "recommended" | "price" | "duration";

const Packages = ({
  items,
  isInnerPage = false,
}: {
  items: TourPackage[];
  isInnerPage?: boolean;
}) => {
  const [searchParams] = useSearchParams();
  const { categorySlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [sort, setSort] = useState<Sort>("recommended");

  const categories = useMemo(() => listCategories(items), [items]);
  const requested = (searchParams.get("category") || categorySlug || ALL)
    .toLowerCase()
    .replace(/-/g, " ");
  const category =
    (isInnerPage &&
      categories.find((name) => name.toLowerCase() === requested)) ||
    ALL;
  const couple = category === "Couples";
  const cardRate = couple ? "couple" : "land";

  const matching = items.filter((item) => matchesCategory(item, category));
  if (sort === "price")
    matching.sort(
      (left, right) =>
        (rateFor(left, cardRate) ?? Infinity) -
          (rateFor(right, cardRate) ?? Infinity) || 0,
    );
  if (sort === "duration")
    matching.sort((left, right) => left.days - right.days);
  const visible = isInnerPage ? matching : matching.slice(0, HOME_LIMIT);

  const selected = items.find((item) => item.id === searchParams.get("trip"));

  const tripSearch = (id?: string) => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("trip", id);
    else next.delete("trip");
    return next.toString();
  };

  // A trip opened from the list closes with Back; a shared link has no list behind it.
  const close = () => {
    if (location.state?.fromList) navigate(-1);
    else
      navigate(
        { search: tripSearch(), hash: location.hash },
        { replace: true },
      );
  };

  return (
    <section
      id="packages"
      className={cx("section", "container")}
      aria-labelledby="packages-title"
    >
      <div className={cx("section-heading")}>
        {isInnerPage ? (
          <h1 id="packages-title">
            {category === ALL ? "All trips" : `${category} trips`}
          </h1>
        ) : (
          <h2 id="packages-title">Find your next trip</h2>
        )}
        <p>Pick a trip to see the full plan, then make it your own.</p>
      </div>

      <nav className={cx("filters")} aria-label="Trip categories">
        {categories.map((name) => (
          <Link
            key={name}
            className={cx("filter")}
            aria-current={isInnerPage && category === name ? "true" : undefined}
            to={
              name === ALL
                ? "/packages"
                : `/packages?category=${encodeURIComponent(name)}`
            }
          >
            {name}
          </Link>
        ))}
      </nav>

      {isInnerPage && (
        <div className={cx("list-toolbar")}>
          <span aria-live="polite">
            {visible.length} {visible.length === 1 ? "trip" : "trips"}
          </span>
          <label>
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
            >
              <option value="recommended">Recommended</option>
              <option value="price">Price, low to high</option>
              <option value="duration">Shortest first</option>
            </select>
          </label>
        </div>
      )}

      <div className={cx("packages-grid", !isInnerPage && "home-grid")}>
        {visible.map((item) => {
          const price = rateFor(item, cardRate);
          return (
            <article className={cx("package-card")} key={item.id}>
              <div className={cx("package-cover")}>
                <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
              </div>
              <div className={cx("package-content")}>
                <p className={cx("package-meta")}>
                  <span>{item.destination}</span>
                  <span>
                    {item.days} days / {item.nights} nights
                  </span>
                </p>
                <h3>
                  <Link
                    to={{
                      search: tripSearch(item.id),
                      hash: location.hash,
                    }}
                    state={{ fromList: true }}
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className={cx("package-route")}>{item.route}</p>
                <div className={cx("package-price")}>
                  <div>
                    <strong className="currency-amount">
                      {price == null ? "Price on request" : formatPrice(price)}
                    </strong>
                    {price != null && <span>{rateUnit(cardRate)}</span>}
                    {!couple && item.flightIncludedPrice != null && (
                      <small className="currency-amount">
                        {formatPrice(item.flightIncludedPrice)} with flights
                      </small>
                    )}
                  </div>
                  <ArrowRight size={20} aria-hidden="true" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={cx("list-footer")}>
        {!isInnerPage && (
          <Link className={cx("button", "button-green")} to="/packages">
            See all {items.length} trips <ArrowRight size={18} />
          </Link>
        )}
        <a
          className={cx("text-link")}
          href={generalEnquiryUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} /> Somewhere else in mind? Ask us
        </a>
      </div>

      {selected && (
        <PackageDialog
          key={selected.id}
          item={selected}
          couple={couple}
          onClose={close}
        />
      )}
    </section>
  );
};

export default Packages;
