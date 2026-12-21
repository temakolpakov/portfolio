import { useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteHeader } from "./components/SiteHeader";
import { routeCommitted } from "./navigation/softNavigate";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { key, pathname } = useLocation();

  /* Runs after the layout effects of the routes below, so scroll is already in place. */
  useLayoutEffect(routeCommitted, [key]);

  return (
    <div className="page">
      <ScrollToTop />
      {pathname === "/" ? null : <SiteHeader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Routes>
    </div>
  );
}
