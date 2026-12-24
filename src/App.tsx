import { lazy, Suspense, useEffect } from "react";
import {
  ArrowRight,
  BedDouble,
  Car,
  Compass,
  MessageCircle,
  Plane,
} from "lucide-react";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import InstagramIcon from "./components/InstagramIcon";
import PackageGallery from "./components/PackageGallery";
import PackagesPage from "./components/PackagesPage";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import { faqs, gallery, site } from "./data/content";
import { metaFor } from "./seo";
import usePageMotion from "./hooks/usePageMotion";
import { cx } from "./styles";
import { assetUrl } from "./utils/assetUrl";
import { generalEnquiryUrl } from "./utils/enquiry";

const AdminApp = lazy(() => import("./admin/AdminApp"));

const steps = [
  ["Pick a trip", "Browse the plans and prices, and open one you like."],
  [
    "Message us",
    "Send your dates and group size on WhatsApp. Ask for any changes.",
  ],
  [
    "Confirm your quote",
    "We share availability, the final itinerary and a price. Then you decide.",
  ],
] as const;

const services = [
  [Compass, "Custom packages"],
  [BedDouble, "Stays & resorts"],
  [Car, "Cab services"],
  [Plane, "International tours"],
] as const;

const LandingPage = () => {
  usePageMotion();
  return (
    <>
      <SiteHeader overlay />
      <main id="main">
        <section className={cx("hero")} aria-labelledby="hero-title">
          <img
            src={`${site.heroImage}&w=2400&q=80`}
            srcSet={[1200, 1600, 2400]
              .map((width) => `${site.heroImage}&w=${width}&q=80 ${width}w`)
              .join(", ")}
            sizes="(min-width: 768px) 100vw, 1200px"
            alt=""
            fetchPriority="high"
          />
          <div className={cx("hero-shade")} />
          <div className={cx("hero-fade")} />
          <div className={cx("container", "hero-layout")}>
            <div className={cx("hero-copy")}>
              <h1 id="hero-title">
                A little further.
                <br />A little more <em>alive.</em>
              </h1>
              <p>
                Thoughtfully planned trips across India and beyond, shaped
                around your dates, your people and your budget.
              </p>
              <div className={cx("hero-actions")}>
                <Link className={cx("button", "button-gold")} to="/packages">
                  Explore trips <ArrowRight size={18} />
                </Link>
                <a
                  className={cx("text-link")}
                  href={generalEnquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} /> Plan with us
                </a>
              </div>
            </div>
          </div>
        </section>

        <PackageGallery />

        <section
          className={cx("section", "container")}
          id="how"
          aria-labelledby="how-title"
        >
          <div className={cx("section-heading")} data-reveal>
            <h2 id="how-title">How booking works</h2>
          </div>
          <ol className={cx("steps")}>
            {steps.map(([title, text], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <ul className={cx("services")} aria-label="What we can arrange">
            {services.map(([Icon, title]) => (
              <li key={title}>
                <Icon size={18} /> {title}
              </li>
            ))}
          </ul>
        </section>

        <section
          className={cx("section", "container")}
          aria-labelledby="gallery-title"
        >
          <div className={cx("section-heading")} data-reveal>
            <h2 id="gallery-title">From our travels</h2>
            <a
              href={site.instagram}
              className={cx("text-link")}
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon size={17} /> {site.handle}
            </a>
          </div>
          <div className={cx("social-gallery")}>
            {gallery.map((item) => (
              <figure key={item.image}>
                <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          className={cx("section", "container", "faq-section")}
          id="faqs"
          aria-labelledby="faq-title"
        >
          <h2 id="faq-title">Before you book</h2>
          <div className={cx("faqs")}>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span className={cx("faq-plus")} aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className={cx("section", "container")}
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className={cx("contact-panel")} data-reveal>
            {/* Unsplash: golden sunset over a coastal road */}
            <img
              src="https://images.unsplash.com/photo-1782067233578-5b8a3822c005?auto=format&fit=crop&w=2400&q=80"
              alt=""
              loading="lazy"
            />
            <h2 id="contact-title">Where to next?</h2>
            <p>Tell us where your mind wanders. We’ll help you get there.</p>
            <a
              className={cx("button", "button-gold")}
              href={generalEnquiryUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
};

const configuredAdminRoute = import.meta.env.VITE_ADMIN_ROUTE?.trim().replace(
  /^\/+|\/+$/g,
  "",
);
const adminRoute = configuredAdminRoute
  ? `/${configuredAdminRoute}`
  : undefined;

const ScrollToTop = () => {
  const { pathname, hash, state } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const { title, description } = metaFor(pathname);
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    // Leave Back/Forward to the browser so visitors return to their place.
    if (navigationType === "POP" || state?.keepScroll) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    // Only a new page or section should move the scroll position.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <>
    <ScrollToTop />
    <Routes>
      {adminRoute && (
        <Route
          path={adminRoute}
          element={
            <Suspense fallback={null}>
              <AdminApp />
            </Suspense>
          }
        />
      )}
      <Route path="/packages" element={<PackagesPage />} />
      <Route path="/packages/:categorySlug" element={<PackagesPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  </>
);

export default App;
