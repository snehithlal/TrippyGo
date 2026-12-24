import { packages, sortPackages } from "../data/packages";
import Packages from "./Packages";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

const PackagesPage = () => (
  <>
    <SiteHeader />
    <main id="main">
      <Packages items={sortPackages(packages)} isInnerPage />
    </main>
    <SiteFooter />
  </>
);

export default PackagesPage;
