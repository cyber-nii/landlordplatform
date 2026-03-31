import React from "react";

interface LoadingSpinnerProps {
  /**
   * size   — controls the spinner dimensions
   * variant — "on-primary" for use inside primary-bg buttons (white ring),
   *           "default" for use on light surfaces (primary-color ring)
   */
  size?: "sm" | "md" | "lg";
  variant?: "on-primary" | "default";
}

const LoadingSpinner = ({
  size = "sm",
  variant = "on-primary",
}: LoadingSpinnerProps) => {
  const dimensions: Record<string, string> = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  const borderWidth: Record<string, string> = {
    sm: "2px",
    md: "2px",
    lg: "3px",
  };

  const trackColor =
    variant === "on-primary"
      ? "rgba(255,255,255,0.3)"
      : "rgba(0,30,64,0.15)"; // primary at 15% opacity

  const spinColor =
    variant === "on-primary"
      ? "#ffffff"
      : "#001e40"; // --color-primary

  return (
    <div
      className={`animate-spin rounded-full ${dimensions[size]}`}
      style={{
        borderWidth: borderWidth[size],
        borderStyle: "solid",
        borderColor: trackColor,
        borderTopColor: spinColor,
      }}
      role="status"
      aria-label="Loading"
    />
  );
};

export default LoadingSpinner;
