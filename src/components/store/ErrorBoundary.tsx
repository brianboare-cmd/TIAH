"use client";

import * as React from "react";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<ErrorBoundaryState>({
    hasError: false,
    error: null,
  });

  if (state.hasError) {
    return (
      <div style={{ padding: "2rem", color: "#000" }}>
        <h2>Something went wrong</h2>
        <pre>{state.error?.message}</pre>
        <pre>{state.error?.stack}</pre>
        <button onClick={() => setState({ hasError: false, error: null })}>
          Try again
        </button>
      </div>
    );
  }

  return children;
}

export function ErrorBoundaryFallback(props: { children: React.ReactNode }) {
  return <ErrorBoundary {...props} />;
}
