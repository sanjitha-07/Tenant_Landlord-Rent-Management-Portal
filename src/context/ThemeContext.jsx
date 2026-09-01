import { createContext, useState, useCallback } from "react";

/**
 * ThemeContext — powers the useContext demo.
 * Holds the current theme ("light" | "dark") plus a toggle function
 * so any descendant component can read/change the theme without prop drilling.
 */
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // useCallback here too — keeps the toggle function reference stable
  // across re-renders so consumers relying on it don't re-render needlessly.
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      <div className={`app-shell theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}
