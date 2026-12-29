import { ViewTransition } from "react";

/** Wraps each page so moving between pages fades instead of jumping. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
