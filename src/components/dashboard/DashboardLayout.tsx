import type { ReactNode } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../ui/Button";
import { useTheme } from "../../hooks/useTheme";

interface DashboardLayoutProps {
  children: ReactNode;
}

const TABS = [
  { label: "Overview", path: "/" },
  { label: "Customers", path: "/customers" },
  { label: "Deals", path: "/deals" },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      {/* Top Navigation */}
      <header
        className="sticky top-0 z-10 px-4 sm:px-6 py-3 flex items-center justify-between"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">📊</span>
          <h1
            className="text-base font-semibold"
            style={{ color: "var(--color-text-primary)" }}
          >
            Venue Analytics
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="text-sm hidden sm:inline"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {user?.isAnonymous ? "Demo Mode" : user?.email}
          </span>
          <button
            onClick={toggleTheme}
            className="text-sm px-2 py-1 rounded-md transition-colors"
            style={{
              color: "var(--color-text-secondary)",
              backgroundColor: "var(--color-bg-hover)",
            }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <Button variant="ghost" size="sm" onClick={logout}>
            Sign out
          </Button>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav
        className="px-4 sm:px-6 flex gap-1 overflow-x-auto"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        {TABS.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              style={{
                color: isActive
                  ? "var(--color-accent)"
                  : "var(--color-text-secondary)",
                borderBottom: isActive
                  ? "2px solid var(--color-accent)"
                  : "2px solid transparent",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Main Content */}
      <main className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
