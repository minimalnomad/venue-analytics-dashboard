import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "danger" | "warning";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  const variantStyles = {
    default: {
      backgroundColor: "var(--color-bg-hover)",
      color: "var(--color-text-secondary)",
    },
    success: {
      backgroundColor: "var(--color-success-bg)",
      color: "var(--color-success)",
    },
    danger: {
      backgroundColor: "var(--color-danger-bg)",
      color: "var(--color-danger)",
    },
    warning: {
      backgroundColor: "var(--color-accent-bg)",
      color: "var(--color-accent)",
    },
  };

  return (
    <span
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={variantStyles[variant]}
    >
      {children}
    </span>
  );
}
