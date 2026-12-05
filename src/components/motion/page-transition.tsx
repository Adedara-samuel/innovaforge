import { ViewTransition } from "react";

/**
 * Cross-route animation. Templates remount on navigation, so <ViewTransition>
 * enter/exit fire there (they would not in a layout). Browsers without the
 * View Transitions API simply swap pages instantly.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
