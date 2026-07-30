import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router does not scroll to URL hashes on navigation the way a plain
// document load does, so route changes (e.g. a detail page's "Back to
// experiences" link) need to do it manually.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
