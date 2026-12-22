import { useEffect, useRef, useState } from "react";

export default function ArchitectCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isOnDark, setIsOnDark] = useState(false);
  const [arriving, setArriving] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Position tracking
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isVisibleRef = useRef(false);
  const arrivalTimer = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on desktop devices with fine pointer
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouch) return;
    setEnabled(true);

    const triggerArrival = () => {
      setArriving(true);
      if (arrivalTimer.current) clearTimeout(arrivalTimer.current);
      arrivalTimer.current = window.setTimeout(() => {
        setArriving(false);
      }, 900);
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setVisible(true);
        ringPos.current = { x: e.clientX, y: e.clientY };
        triggerArrival();
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      setVisible(false);
      setArriving(false);
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const onMouseEnter = (e: MouseEvent) => {
      isVisibleRef.current = true;
      setVisible(true);
      mousePos.current = { x: e.clientX, y: e.clientY };
      ringPos.current = { x: e.clientX, y: e.clientY };
      triggerArrival();
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    // Hover listener using event delegation
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Detect dark backgrounds (Hero, dark footer, dark menu panel, etc.)
      const darkEl = target.closest(
        ".hero, .pd-hero, .site-footer.is-dark, .menu-panel.is-open, .liquid-nav, .liquid-mobile-menu, .projects, .contact, .is-dark, [data-theme='dark']",
      );
      setIsOnDark(Boolean(darkEl));

      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, .clickable, .menu-btn, .project, .project-card, .service-item, .card",
      );

      setHovered(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onMouseOver, { passive: true });

    // Smooth lerp loop for the drafting ring
    let rafId: number;
    const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

    const render = () => {
      if (isVisibleRef.current && ringRef.current) {
        ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.2);
        ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.2);

        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      if (arrivalTimer.current) clearTimeout(arrivalTimer.current);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className={`architect-cursor-root ${visible ? "is-visible" : ""} ${
        isOnDark ? "is-on-dark" : "is-on-light"
      } ${arriving ? "is-arriving" : ""} ${hovered ? "is-hovered" : ""} ${
        clicked ? "is-clicked" : ""
      }`}
      aria-hidden="true"
    >
      {/* Precision drafting center point */}
      <div ref={dotRef} className="architect-cursor-dot" />

      {/* Hairline CAD ring with drafting crosshairs & arrival ripples */}
      <div ref={ringRef} className="architect-cursor-ring">
        {/* Radar wave ping when arriving in the website */}
        {arriving && <span className="cursor-arrival-ping" />}
        <span className="cursor-crosshair ch-n" />
        <span className="cursor-crosshair ch-s" />
        <span className="cursor-crosshair ch-e" />
        <span className="cursor-crosshair ch-w" />
      </div>
    </div>
  );
}
