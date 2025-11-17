// src/components/ThemeToggle.jsx
import { useTheme } from "../context/ThemeContext.jsx";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const themes = ["spring", "winter", "autumn"];
  const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length];

  return (
    <button onClick={() => setTheme(nextTheme)} aria-label="Change theme">
      {theme === "spring" && "🌸 Spring"}
      {theme === "winter" && "❄️ Winter"}
      {theme === "autumn" && "🍂 Autumn"}
    </button>
  );
}
