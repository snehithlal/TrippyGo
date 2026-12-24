import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { cx } from "../styles";
import { generalEnquiryUrl } from "../utils/enquiry";
import Brand from "./Brand";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/packages", label: "Trips" },
  { to: "/#how", label: "How it works" },
  { to: "/#faqs", label: "FAQs" },
];

/** `overlay` lets the header sit on the hero photo until the visitor scrolls. */
const SiteHeader = ({ overlay = false }: { overlay?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!overlay) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overlay]);

  // Repeat clicks keep the same hash, so scroll here as well as on navigation.
  const follow = (to: string) => {
    setMenu(false);
    const id = to.split("#")[1];
    if (id) document.getElementById(id)?.scrollIntoView();
  };

  return (
    <>
      <a className={cx("skip-link")} href="#main">
        Skip to content
      </a>
      <header
        className={cx(
          "header",
          overlay && !scrolled && !menu && "header-overlay",
        )}
      >
        <div className={cx("container", "nav-wrap")}>
          <Brand />
          <nav
            id="navigation"
            className={cx("navigation", menu && "is-open")}
            aria-label="Main navigation"
          >
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                aria-current={pathname === to ? "page" : undefined}
                onClick={() => follow(to)}
              >
                {label}
              </Link>
            ))}
            <a
              className={cx("button", "button-green")}
              href={generalEnquiryUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Chat with us
            </a>
          </nav>
          <div className={cx("header-actions")}>
            <ThemeToggle />
            <button
              type="button"
              className={cx("menu-button")}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default SiteHeader;
