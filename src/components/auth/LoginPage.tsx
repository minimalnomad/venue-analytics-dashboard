import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";
import Card from "../ui/Card";

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle, loginAsDemo } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await loginWithEmail(email, password);
    } catch {
      setError("Invalid email or password. Try the demo instead!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setIsLoading(true);
    try {
      await loginWithGoogle();
    } catch {
      setError("Google sign-in failed. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setIsLoading(true);
    try {
      await loginAsDemo();
    } catch {
      setError("Demo login failed. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-semibold mb-2"
            style={{ color: "var(--color-text-primary)" }}
          >
            📊 Venue Analytics
          </h1>
          <p style={{ color: "var(--color-text-secondary)" }}>
            Real-time insights for your venue
          </p>
        </div>

        <Card>
          {/* Email/Password Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@venue.com"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
                required
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-lg text-sm outline-none transition-colors"
                style={{
                  backgroundColor: "var(--color-bg-secondary)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-primary)",
                }}
                required
              />
            </div>

            {error && (
              <p
                className="text-sm px-3 py-2 rounded-lg"
                style={{
                  backgroundColor: "var(--color-danger-bg)",
                  color: "var(--color-danger)",
                }}
              >
                {error}
              </p>
            )}

            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div
              className="flex-1 h-px"
              style={{ backgroundColor: "var(--color-border)" }}
            />
            <span
              className="text-xs"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              or
            </span>
            <div
              className="flex-1 h-px"
              style={{ backgroundColor: "var(--color-border)" }}
            />
          </div>

          {/* Alternative login buttons */}
          <div className="space-y-3">
            <Button
              variant="secondary"
              fullWidth
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              Continue with Google
            </Button>
            <Button
              variant="ghost"
              fullWidth
              onClick={handleDemoLogin}
              disabled={isLoading}
            >
              🎯 Try Demo (no signup needed)
            </Button>
          </div>
        </Card>

        <p
          className="text-center text-xs mt-6"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          Built by Jin Sin — Portfolio Project
        </p>
      </div>
    </div>
  );
}
