import { Link } from "react-router-dom";
import { site } from "../data/content";
import { cx } from "../styles";
import { assetUrl } from "../utils/assetUrl";

const Brand = () => (
  <Link
    className={cx("brand")}
    to="/"
    aria-label="TrippyGo home"
    onClick={() => window.scrollTo({ top: 0 })}
  >
    <img
      className={cx("brand-logo")}
      src={assetUrl(site.logo)}
      alt=""
      width="42"
      height="42"
    />
    <span>{site.name}</span>
  </Link>
);

export default Brand;
