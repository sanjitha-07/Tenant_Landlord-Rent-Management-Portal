import { Suspense } from "react";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  return (
    <ThemeProvider>
      {/* Suspense is required because the `use` hook inside Dashboard
          suspends rendering until the simulated data promise resolves. */}
      <Suspense fallback={<p className="loading">Loading dashboard…</p>}>
        <Dashboard />
      </Suspense>
    </ThemeProvider>
  );
}
