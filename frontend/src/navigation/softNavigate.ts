import type { NavigateFunction, To } from "react-router-dom";

let settle: (() => void) | null = null;

/** Called once the new route has committed, so the browser can take its second snapshot. */
export function routeCommitted() {
  settle?.();
  settle = null;
}

export function softNavigate(navigate: NavigateFunction, to: To) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || typeof document.startViewTransition !== "function") {
    navigate(to);
    return;
  }

  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        settle = resolve;
        window.setTimeout(routeCommitted, 400);
        navigate(to);
      }),
  );
}
