import React, { useState } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#resume", label: "Resume" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ dark, onToggleTheme, isAdmin, onOpenAdmin }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return html`
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#090E1A]/85 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white font-display font-bold text-sm shadow-lg shadow-sky-500/20">
            RG
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
              Rohit Gaikwad
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Data Analyst Portfolio
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          ${NAV_LINKS.map(
            (item) => html`
              <a
                key=${item.href}
                href=${item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              >
                ${item.label}
              </a>
            `
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick=${onToggleTheme}
            aria-label="Toggle color theme"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
          >
            <${Icon} name=${dark ? "sun" : "moon"} className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick=${onOpenAdmin}
            className=${`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              isAdmin
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400"
                : "bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 border-slate-700 hover:border-sky-500"
            }`}
          >
            <${Icon} name="shield" className="w-3.5 h-3.5" />
            <span>${isAdmin ? "Admin Panel" : "Admin"}</span>
          </button>

          <button
            type="button"
            onClick=${() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
          >
            <${Icon} name=${mobileOpen ? "x" : "menu"} className="w-4 h-4" />
          </button>
        </div>
      </div>

      ${mobileOpen &&
      html`
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] px-4 py-3 space-y-1">
          ${NAV_LINKS.map(
            (item) => html`
              <a
                key=${item.href}
                href=${item.href}
                onClick=${() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ${item.label}
              </a>
            `
          )}
        </div>
      `}
    </header>
  `;
}
