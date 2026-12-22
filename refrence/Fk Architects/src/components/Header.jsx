import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useGlobal } from "../context/GlobalContext";

const menu = [
  { label: "Home", to: "/" },
  { label: "Construction", to: "/construction" },
  { label: "Architect", to: "/architecture" },
  { label: "Interior", to: "/interior-design" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  // { label: "Articles", to: "/articles" }, temp commented
  { label: "Contact", to: "/", hash: "contact" },
];

function isRouteActive(item, currentPath) {
  if (item.hash) return false;
  if (item.to === "/") return currentPath === "/";
  if (item.to === "/interior-design") {
    return (
      currentPath.startsWith("/interior-design") ||
      currentPath.startsWith("/interior-architecture")
    );
  }
  return currentPath.startsWith(item.to);
}

export default function Header() {
  const { menuOpen, toggleMenu, closeMenu, scrollToSection } = useGlobal();
  const [overDark, setOverDark] = useState(true);
  const [indicator, setIndicator] = useState({ width: 0, left: 0, opacity: 0 });
  const routerState = useRouterState();
  const currentPath = routerState?.location?.pathname || "/";

  const navMenuRef = useRef(null);
  const itemRefs = useRef([]);

  const navLinks = menu.filter((item) => item.label !== "Contact");
  const contactItem = menu.find((item) => item.label === "Contact");
  const activeIndex = navLinks.findIndex((item) => isRouteActive(item, currentPath));

  const moveIndicatorToEl = useCallback((el) => {
    if (!el) {
      setIndicator((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setIndicator({
      width: el.offsetWidth,
      left: el.offsetLeft,
      opacity: 1,
    });
  }, []);

  const syncActiveIndicator = useCallback(() => {
    const activeEl = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    moveIndicatorToEl(activeEl);
  }, [activeIndex, moveIndicatorToEl]);

  useLayoutEffect(() => {
    syncActiveIndicator();
  }, [syncActiveIndicator, currentPath]);

  useEffect(() => {
    let mounted = true;
    const onResize = () => {
      if (window.innerWidth > 900) {
        closeMenu();
      }
      syncActiveIndicator();
    };

    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (mounted) syncActiveIndicator();
      });
    }

    return () => {
      mounted = false;
      window.removeEventListener("resize", onResize);
    };
  }, [closeMenu, syncActiveIndicator]);

  useEffect(() => {
    closeMenu();
  }, [currentPath, closeMenu]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  useEffect(() => {
    const checkSurface = () => {
      const darkSections = document.querySelectorAll(
        ".hero, .discipline-hero, .projects, .contact",
      );
      let isDark = false;
      for (const el of darkSections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 72 && rect.bottom >= 36) {
          isDark = true;
          break;
        }
      }
      setOverDark(isDark);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkSurface();
      });
    };

    checkSurface();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [currentPath]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = (item, e) => {
    closeMenu();
    if (item.hash && currentPath === "/") {
      e.preventDefault();
      scrollToSection(item.hash);
    }
  };

  return (
    <>
      <header
        className={`liquid-nav ${overDark ? "is-over-dark" : "is-over-light"} ${
          menuOpen ? "is-menu-open" : ""
        }`}
      >
        <Link to="/" className="liquid-logo" onClick={closeMenu} aria-label="FK Architects Home">
          <img
            src="/assets/fk-logo.png"
            alt=""
            className="liquid-logo-mark"
            aria-hidden="true"
          />
          <span className="liquid-logo-text">
            <span className="liquid-logo-name">FK ARCHITECTS</span>
            <span className="liquid-logo-sub">ARCHITECTURE // INTERIORS</span>
          </span>
        </Link>

        <nav
          ref={navMenuRef}
          className="liquid-nav-menu"
          aria-label="Main Navigation"
          onMouseLeave={syncActiveIndicator}
        >
          <div
            className="liquid-indicator"
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              transform: `translateX(${indicator.left}px)`,
              opacity: indicator.opacity,
            }}
          />

          {navLinks.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                to={item.to}
                hash={item.hash}
                className={`liquid-nav-item ${active ? "active" : ""}`}
                onClick={(e) => handleLinkClick(item, e)}
                onMouseEnter={(e) => moveIndicatorToEl(e.currentTarget)}
                onFocus={(e) => moveIndicatorToEl(e.currentTarget)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {contactItem && (
          <Link
            to={contactItem.to}
            hash={contactItem.hash}
            className="liquid-cta"
            onClick={(e) => handleLinkClick(contactItem, e)}
          >
            {contactItem.label}
          </Link>
        )}

        <button
          type="button"
          className={`liquid-mobile-btn ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div
        className={`liquid-mobile-menu ${menuOpen ? "active" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation">
          {navLinks.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className={`liquid-mobile-link ${active ? "active" : ""}`}
                onClick={(e) => handleLinkClick(item, e)}
              >
                {item.label}
              </Link>
            );
          })}

          {contactItem && (
            <Link
              to={contactItem.to}
              hash={contactItem.hash}
              className="liquid-mobile-cta"
              onClick={(e) => handleLinkClick(contactItem, e)}
            >
              {contactItem.label}
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
