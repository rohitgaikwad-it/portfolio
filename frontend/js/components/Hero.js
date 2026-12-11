import React from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { handleCardMouseMove, handleCardMouseLeave, useCountUp, HeroConstellation } from "../effects.js?v=2";

const HERO_STACK_BADGES = [
  "Excel",
  "Python",
  "MySQL",
  "Power BI",
  "DAX",
  "Dashboard Development",
  "Power Query",
  "Data Modeling",
];

export function Hero({ profile, stats, farmSummary }) {
  const projCount = useCountUp(stats.projectsCount, 800);
  const skillCount = useCountUp(stats.skillsCount, 1000);
  const certCount = useCountUp(stats.certsCount, 850);
  const internMonths = useCountUp(4, 700);

  return html`
    <section id="home" className="relative overflow-hidden bg-grid-pattern pt-14 pb-20 lg:pt-20 lg:pb-24">
      <${HeroConstellation} />
      <div className="animate-orb absolute -top-24 -left-24 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="animate-orb-reverse absolute bottom-0 right-0 w-[26rem] h-[26rem] bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left Column -->
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-semibold">${profile.full_name}</span>
              <span className="text-slate-400">•</span>
              <span className="inline-flex items-center gap-1">
                <${Icon} name="map-pin" className="w-3 h-3" />
                ${profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400">
                ${profile.role_title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                ${profile.headline}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 animate-gradient-text">
                ${profile.subtitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              ${profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 hover:scale-[1.02] transition-all"
              >
                <span>View Projects</span>
                <${Icon} name="arrow-right" className="w-4 h-4" />
              </a>

              <a
                href="/api/resume/download"
                className="btn-shine inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/90 hover:border-emerald-500 text-slate-800 dark:text-slate-100 font-semibold text-sm hover:scale-[1.02] transition-all"
              >
                <${Icon} name="download" className="w-4 h-4 text-emerald-500" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 font-semibold text-sm transition-all"
              >
                <${Icon} name="mail" className="w-4 h-4 text-sky-500" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href=${profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-sky-500 hover:text-sky-500 hover:-translate-y-0.5 text-xs font-medium transition-all"
              >
                <${Icon} name="github" className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href=${profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-sky-500 hover:text-sky-500 hover:-translate-y-0.5 text-xs font-medium transition-all"
              >
                <${Icon} name="linkedin" className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <!-- Right Column: Dashboard-Inspired Executive Telemetry Card -->
          <div className="lg:col-span-5 animate-fade-up">
            <div
              onMouseMove=${handleCardMouseMove}
              onMouseLeave=${handleCardMouseLeave}
              className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#111827]/95 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 p-5 sm:p-6 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="hero-avatar-frame shrink-0">
                    <div className="hero-avatar-glow" aria-hidden="true"></div>
                    <div className="hero-avatar-pulse" aria-hidden="true"></div>
                    <div className="hero-avatar-beam-track" aria-hidden="true"></div>
                    <img
                      src="/uploads/profile-photo.jpg"
                      alt=${profile.full_name}
                      className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-[center_15%] bg-white shadow-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-sky-500">
                      Analytics Overview
                    </div>
                    <div className="font-display font-bold text-slate-900 dark:text-white text-base sm:text-lg truncate">
                      ${profile.full_name}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      Portfolio Snapshot
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  DATA ANALYTICS
                </span>
              </div>

              <div className="hero-stack-marquee py-1">
                <div className="hero-stack-track">
                  ${[...HERO_STACK_BADGES, ...HERO_STACK_BADGES].map(
                    (badge, idx) => html`
                      <span
                        key=${`${badge}-${idx}`}
                        aria-hidden=${idx >= HERO_STACK_BADGES.length ? "true" : undefined}
                        className=${`px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-[#0B1120] border border-sky-500/25 text-slate-700 dark:text-sky-300 whitespace-nowrap shrink-0 ${
                          idx >= HERO_STACK_BADGES.length ? "hero-stack-dup" : ""
                        }`}
                      >
                        ${badge}
                      </span>
                    `
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="animated-subframe rounded-xl p-3.5 bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 hover:border-sky-500/40 transition-colors">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Projects Built</div>
                  <div className="font-display text-2xl font-bold text-sky-500 mt-1">
                    ${projCount}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">BI, AI & Analytics</div>
                </div>
                <div className="animated-subframe rounded-xl p-3.5 bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/40 transition-colors">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Internship</div>
                  <div className="font-display text-2xl font-bold text-emerald-500 mt-1">
                    ${internMonths} Mos
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">Knowletive Services</div>
                </div>
                <div className="animated-subframe rounded-xl p-3.5 bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/40 transition-colors">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Technical Skills</div>
                  <div className="font-display text-2xl font-bold text-indigo-500 dark:text-indigo-400 mt-1">
                    ${skillCount}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">Python, SQL, Power BI</div>
                </div>
                <div className="animated-subframe rounded-xl p-3.5 bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 hover:border-amber-500/40 transition-colors">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Certifications</div>
                  <div className="font-display text-2xl font-bold text-amber-500 mt-1">
                    ${certCount}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-0.5">Verified Documents</div>
                </div>
              </div>

              <!-- Workflow Pipeline -->
              <div className="animated-subframe rounded-xl p-4 bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>CORE ANALYTICS WORKFLOW</span>
                  <span className="text-sky-500">ETL → BI</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center text-[11px] font-medium">
                  ${["Collect", "Clean & EDA", "SQL Model", "Power BI"].map(
                    (step, i) => html`
                      <div
                        key=${step}
                        className="py-2 px-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/50 hover:-translate-y-0.5 transition-all"
                      >
                        <div className="text-[10px] font-mono text-sky-500">0${i + 1}</div>
                        <div className="truncate">${step}</div>
                      </div>
                    `
                  )}
                </div>
              </div>

              ${farmSummary?.available &&
              html`
                <div className="animated-subframe flex items-center justify-between text-xs px-3 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                  <span className="font-medium">Live Dataset Loaded: Farm Dashboard</span>
                  <span className="font-mono font-semibold">
                    ${farmSummary.summary.total_records} rows · ${farmSummary.summary.total_yield_kg.toLocaleString()} kg
                  </span>
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
