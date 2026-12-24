import { Moon, Sun } from "lucide-react";
import { cx } from "../styles";

/* index.html applies the saved theme before first paint, so both icons are
   rendered and CSS shows the right one without a hydration mismatch. */
const toggleTheme = () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("trippygo-theme", theme);
  } catch {
    // Storage can be blocked; the switch still works for this visit.
  }
};

const ThemeToggle = () => (
  <button
    type="button"
    className={cx("theme-toggle")}
    onClick={toggleTheme}
    aria-label="Switch between light and dark colours"
    title="Switch between light and dark colours"
  >
    <Moon size={20} className="dark:hidden" />
    <Sun size={20} className="hidden dark:block" />
  </button>
);

export default ThemeToggle;
