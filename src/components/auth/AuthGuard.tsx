import type { ReactNode } from "react";
import { useAuth } from "../../hooks/useAuth";
import LoginPage from "./LoginPage";
import Skeleton from "../ui/Skeleton";

interface AuthGuardProps {
  children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--color-bg-primary)" }}
      >
        <div className="space-y-3 w-64">
          <Skeleton height="40px" />
          <Skeleton height="20px" width="80%" />
          <Skeleton height="20px" width="60%" />
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return <>{children}</>;
}
