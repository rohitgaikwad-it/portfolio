import React, { useState, useEffect } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "./icons.js";

/** Track cursor coordinates on a dashboard card for subtle spotlight glow + 3D tilt. */
export function handleCardMouseMove(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty("--mx", `${x}px`);
  e.currentTarget.style.setProperty("--my", `${y}px`);
  const rx = ((y - rect.height / 2) / rect.height) * -3.5;
  const ry = ((x - rect.width / 2) / rect.width) * 3.5;
  e.currentTarget.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
}

export function handleCardMouseLeave(e) {
  e.currentTarget.style.transform = "";
}

/** Smooth count-up animation hook for KPI numbers. */
export function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const end = Number(target) || 0;
    if (end === 0) {
      setValue(0);
      return;
    }
    let startTime = null;
    let rafId = null;

    const tick = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(end * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return value;
}

/** Observe all `.reveal` elements whenever content changes and animate on scroll. */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    const resetTilt = (e) => {
      const card = e.target?.closest?.(".dashboard-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    };
    document.addEventListener("mouseout", resetTilt);

    return () => {
      observer.disconnect();
      document.removeEventListener("mouseout", resetTilt);
    };
  }, deps);
}

/** Top scroll-progress bar, full-page ambient aura, constellation canvas & Back-to-Top button. */
export function ScrollEnhancements() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const canvasRef = React.useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setProgress(docHeight > 0 ? Math.min((scrolled / docHeight) * 100, 100) : 0);
      setShowTop(scrolled > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let rafId = null;
    let nodes = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(44, Math.max(18, Math.floor(canvas.width / 38)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.0,
      }));
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains("dark");
      const dotCol = isDark ? "rgba(56, 189, 248, 0.45)" : "rgba(2, 132, 199, 0.35)";
      const lineBase = isDark ? "56, 189, 248" : "2, 132, 199";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
        if (a.y < 0 || a.y > canvas.height) a.vy *= -1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotCol;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 140) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return html`
    <canvas
      ref=${canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 opacity-50"
    ></canvas>

    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 transition-[width] duration-150"
        style=${{ width: `${progress}%` }}
      ></div>
    </div>

    ${showTop &&
    html`
      <button
        type="button"
        onClick=${() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-slate-900/90 dark:bg-sky-500 text-white shadow-lg shadow-sky-500/25 border border-slate-700/60 dark:border-sky-400/50 hover:scale-110 transition-transform animate-fade-up"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    `}
  `;
}

/** Kept for backward compatibility; full-page constellation renders in ScrollEnhancements. */
export function HeroConstellation() {
  return null;
}

/** Shared animated glowing perimeter ring, pulse wave, and traveling energy nodes. */
export function AnimatedProjectFrameDecor() {
  return html`
    <div className="contents">
      <div className="project-frame-glow" aria-hidden="true"></div>
      <div className="project-frame-pulse-wave" aria-hidden="true"></div>
      <div className="project-frame-orbit" aria-hidden="true">
        <span className="project-orbit-dot project-orbit-dot-1"></span>
        <span className="project-orbit-dot project-orbit-dot-2"></span>
      </div>
      <div className="project-frame-beam" aria-hidden="true"></div>
    </div>
  `;
}

/** Shared animated HUD reticle brackets around media/panel frames. */
export function AnimatedFrameCorners() {
  return html`
    <div className="project-frame-corners" aria-hidden="true">
      <span className="project-corner project-corner-tl"></span>
      <span className="project-corner project-corner-tr"></span>
      <span className="project-corner project-corner-bl"></span>
      <span className="project-corner project-corner-br"></span>
    </div>
  `;
}
