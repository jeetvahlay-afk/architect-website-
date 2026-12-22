import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import Lenis from "lenis";
import { GlobalProvider } from "../context/GlobalContext";
import { smoothScrollTo } from "../lib/smoothScroll";
import Header from "./Header";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import ArchitectCursor from "./ArchitectCursor";
import ArcheaLoader from "./ArcheaLoader";
import "../styles/global.css";
import "../styles/responsive.css";
import "../styles/pages.css";
import "../styles/disciplines.css";

const DISCIPLINE_PATHS = [
  "/construction",
  "/architecture",
  "/interior-design",
  "/interior-architecture",
];

function InitialLoadWatcher() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isDiscipline = DISCIPLINE_PATHS.includes(pathname);
    if (!isDiscipline && typeof window !== "undefined") {
      const timer = window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent("korda-video-ready"));
      }, 950);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [pathname]);

  return null;
}

export default function SiteShell({ children }) {
  const { pathname, hash } = useLocation();

  // Global Lenis smooth scroll across desktop mouse wheel and mobile touch
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof ResizeObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    ) {
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchInertiaExponent: 1.5,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
      anchors: false,
    });

    window.__lenis = lenis;
    window.dispatchEvent(new CustomEvent("korda-lenis-ready"));

    return () => {
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (hash) {
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(hash);
        if (el) {
          smoothScrollTo(el, { duration: 1.0 });
          return;
        }
        if (tries < 6) {
          tries += 1;
          window.setTimeout(tryScroll, 80);
        }
      };
      tryScroll();
      return undefined;
    }
    smoothScrollTo(0, { immediate: true });
    return undefined;
  }, [pathname, hash]);

  return (
    <GlobalProvider>
      <ArcheaLoader />
      <InitialLoadWatcher />
      <div className="korda">
        <ArchitectCursor />
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <Newsletter />
          <Footer />
        </footer>
      </div>
    </GlobalProvider>
  );
}
