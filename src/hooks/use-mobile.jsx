import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    // Set initial state from media query
    setIsMobile(mql.matches);

    const onChange = (event) => {
      setIsMobile(event.matches);
    };

    // Modern browsers
    mql.addEventListener?.("change", onChange);

    // Fallback for older browsers
    mql.addListener?.(onChange);

    return () => {
      mql.removeEventListener?.("change", onChange);
      mql.removeListener?.(onChange);
    };
  }, []);

  return isMobile;
}
