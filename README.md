# Tenant Landlord Rent Management Portal — React Hooks Demo

A single-page React app that demonstrates all 7 hooks in one working
`Dashboard` component, styled to match the PropConnect mockup (navy + gold).

## Hooks covered

| Hook | Where it's used |
|---|---|
| `useState` | Search text, selected month filter |
| `useEffect` | Auto-focus the search box on mount |
| `useContext` | Reads theme + toggle from `ThemeContext` (see below) |
| `useMemo` | Derives Paid / Pending / Overdue % from the payments list |
| `useCallback` | Memoized search input handler |
| `useRef` | DOM reference to the search input |
| `use` (React 19) | Reads a simulated async data-fetch promise directly during render |

## Theme switching (useContext)

`src/context/ThemeContext.jsx` holds `theme` (`"light"` / `"dark"`) and a
`toggleTheme` function. Any component can read/change it via
`useContext(ThemeContext)` — no prop drilling. Click **"🌙 Dark Mode" /
"☀️ Light Mode"** in the top bar to see it switch live.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.jsx                 → React root
  App.jsx                  → ThemeProvider + Suspense boundary (for `use`)
  context/ThemeContext.jsx → useContext + useCallback (theme toggle)
  components/Dashboard.jsx → all 7 hooks, fully commented
  styles.css                → light/dark theme variables
```
