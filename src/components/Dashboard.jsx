import {
  useState,
  useEffect,
  useContext,
  useMemo,
  useCallback,
  useRef,
  use,
} from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

/* ------------------------------------------------------------------ */
/* Simulated backend call. Wrapped in a module-level cached promise so */
/* the `use` hook has something to suspend on and resolve just once.   */
/* ------------------------------------------------------------------ */
let cachedPromise = null;
function fetchDashboardData() {
  if (!cachedPromise) {
    cachedPromise = new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          properties: 9,
          activeLeases: 7,
          monthlyRent: 186000,
          pending: 22000,
          payments: [
            { id: "INV001", tenant: "Divya Priya", amount: 25000, status: "Paid", month: "Aug" },
            { id: "INV002", tenant: "Arjun Kumar", amount: 45000, status: "Paid", month: "Aug" },
            { id: "INV003", tenant: "Meena Suresh", amount: 22000, status: "Pending", month: "Jul" },
            { id: "INV004", tenant: "Vignesh R.", amount: 35000, status: "Overdue", month: "Jun" },
            { id: "INV005", tenant: "Divya Priya", amount: 25000, status: "Paid", month: "Jul" },
            { id: "INV006", tenant: "Arjun Kumar", amount: 45000, status: "Pending", month: "May" },
            { id: "INV007", tenant: "Meena Suresh", amount: 22000, status: "Paid", month: "May" },
            { id: "INV008", tenant: "Vignesh R.", amount: 35000, status: "Paid", month: "Jul" },
          ],
        });
      }, 400);
    });
  }
  return cachedPromise;
}

export default function Dashboard() {
  /* 1. useContext — reads the shared theme value + toggle function
        from ThemeContext without prop-drilling through parents.       */
  const { theme, toggleTheme } = useContext(ThemeContext);

  /* 2. use — reads the resolved value of a promise directly during
        render (React 19). Suspends the component until data arrives. */
  const data = use(fetchDashboardData());

  /* 3. useState — local, component-owned UI state.                    */
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("Aug");

  /* 4. useRef — keeps a mutable reference to a DOM node (the search
        input) that persists across renders without causing re-renders.*/
  const searchInputRef = useRef(null);

  /* 5. useEffect — a side effect that runs after the component mounts:
        auto-focuses the search box.                                   */
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  /* Payments for the currently selected month — this is what makes the
     month dropdown actually change the tenant history shown below.    */
  const monthPayments = data.payments.filter((p) => p.month === month);

  /* 6. useMemo — expensive-ish derived calculation (payment status
        percentages) recomputed only when the month-filtered payments
        change, not on every render (e.g. not when `search` changes).  */
  const paymentStats = useMemo(() => {
    const total = monthPayments.length || 1;
    const count = (status) =>
      monthPayments.filter((p) => p.status === status).length;
    return {
      paidPct: Math.round((count("Paid") / total) * 100),
      pendingPct: Math.round((count("Pending") / total) * 100),
      overduePct: Math.round((count("Overdue") / total) * 100),
    };
  }, [monthPayments]);

  /* 7. useCallback — memoizes the search handler so it keeps the same
        function identity across re-renders (useful when passed down
        to memoized child components).                                */
  const handleSearchChange = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPayments = monthPayments.filter((p) =>
    p.tenant.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <h1 className="page-heading">Tenant Landlord Rent Management Portal</h1>

      <header className="topbar">
        <input
          ref={searchInputRef}
          className="search-input"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search tenant…"
        />
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      <div className="stat-row">
        <Stat label="Properties" value={data.properties} />
        <Stat label="Active Leases" value={data.activeLeases} />
        <Stat
          label="Monthly Rent"
          value={`₹${data.monthlyRent.toLocaleString("en-IN")}`}
        />
        <Stat
          label="Pending"
          value={`₹${data.pending.toLocaleString("en-IN")}`}
        />
      </div>

      <div className="filter-row">
        <label htmlFor="month">Month</label>
        <select
          id="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        >
          {["May", "Jun", "Jul", "Aug"].map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <h3>Payment Status</h3>
        <div className="donut-legend">
          <span className="dot paid" /> Paid {paymentStats.paidPct}%
          <span className="dot pending" /> Pending {paymentStats.pendingPct}%
          <span className="dot overdue" /> Overdue {paymentStats.overduePct}%
        </div>
      </div>

      <div className="card">
        <h3>Payments &amp; Invoices</h3>
        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Tenant</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.tenant}</td>
                <td>₹{p.amount.toLocaleString("en-IN")}</td>
                <td>
                  <span className={`pill ${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredPayments.length === 0 && (
              <tr>
                <td colSpan={4} className="empty">
                  {search
                    ? `No tenants match "${search}" in ${month}.`
                    : `No payment records for ${month}.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="lbl">{label}</div>
      <div className="val">{value}</div>
    </div>
  );
}
