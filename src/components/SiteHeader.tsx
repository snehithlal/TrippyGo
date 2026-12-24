import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";
import { cx } from "../styles";
import { generalEnquiryUrl } from "../utils/enquiry";
import Brand from "./Brand";

const links = [
  { to: "/packages", label: "Trips" },
  { to: "/#how", label: "How it works" },
  { to: "/#faqs", label: "FAQs" },
];

const SiteHeader = () => {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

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
      <header className={cx("header")}>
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
      </header>
    </>
  );
};

export default SiteHeader;
