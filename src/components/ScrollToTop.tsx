import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Component to scroll to top when route changes
 * This ensures that when navigating between pages, the user starts at the top
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top smoothly when pathname changes
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}
