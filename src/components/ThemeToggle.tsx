import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "../theme/theme-context";

function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-lg border border-edge p-2.5 text-muted hover:text-main"
    >
      {isDark ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default ThemeToggle;