import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { site } from "../data/content";
import { cx } from "../styles";
import Brand from "./Brand";
import InstagramIcon from "./InstagramIcon";

const SiteFooter = () => (
  <footer className={cx("footer")}>
    <div className={cx("container", "footer-top")}>
      <Brand />
      <div className={cx("footer-links")}>
        <Link to="/packages">All trips</Link>
        {site.phones.map((phone) => (
          <a key={phone.value} href={`tel:${phone.value}`}>
            <Phone size={15} /> {phone.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`}>
          <Mail size={15} /> {site.email}
        </a>
        <a href={site.instagram} target="_blank" rel="noreferrer">
          <InstagramIcon size={16} /> {site.handle}
        </a>
      </div>
    </div>
    <p className={cx("container", "footer-bottom")}>
      © {new Date().getFullYear()} TrippyGo. Made for the memories.
    </p>
  </footer>
);

export default SiteFooter;
