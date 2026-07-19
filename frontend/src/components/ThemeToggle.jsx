import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 18px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        background: darkMode ? "#facc15" : "#1e293b",
        color: darkMode ? "#000" : "#fff",
        fontWeight: "bold",
      }}
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}