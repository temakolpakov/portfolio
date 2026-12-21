import { useEffect, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { HomePage } from "./pages/HomePage";
import { ProjectPage } from "./pages/ProjectPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  const resetScroll = () => {
    if (hash) {
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  useLayoutEffect(resetScroll, [pathname, hash]);
  useEffect(resetScroll, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="page">
      <ScrollToTop />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Routes>
      <SiteFooter />
    </div>
  );
}
