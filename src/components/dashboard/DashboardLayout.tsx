import { ReactNode } from "react";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();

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
        {["Overview", "Customers", "Deals"].map((tab) => (
          <button
            key={tab}
            className="px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
            style={{
              color:
                tab === "Overview"
                  ? "var(--color-accent)"
                  : "var(--color-text-secondary)",
              borderBottom:
                tab === "Overview"
                  ? "2px solid var(--color-accent)"
                  : "2px solid transparent",
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
