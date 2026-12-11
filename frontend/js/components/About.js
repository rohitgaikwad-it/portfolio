import React from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { handleCardMouseMove } from "../effects.js?v=2";

export function About({ profile }) {
  const experience = profile.experience || [];

  return html`
    <section id="about" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="reveal max-w-3xl space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
            01 // Profile & Experience
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            About Me
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            ${profile.summary}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <!-- Internship Experience -->
          <div className="lg:col-span-7 reveal reveal-delay-1">
            ${experience.map(
              (exp, idx) => html`
                <div
                  key=${idx}
                  onMouseMove=${handleCardMouseMove}
                  className="dashboard-card h-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-sm space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500 shrink-0">
                        <${Icon} name="briefcase" className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-sky-500">
                          Internship Experience
                        </div>
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          ${exp.role} — ${exp.company}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          ${exp.location || "Maharashtra, India"}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                      ${exp.duration}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Responsibilities
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                      ${(exp.responsibilities || []).map(
                        (resp, rIdx) => html`
                          <li
                            key=${rIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                          >
                            <${Icon}
                              name="check-circle"
                              className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                            />
                            <span>${resp}</span>
                          </li>
                        `
                      )}
                    </ul>
                  </div>
                </div>
              `
            )}
          </div>

          <!-- Career Objective & Analytical Focus -->
          <div className="lg:col-span-5 reveal reveal-delay-2 flex flex-col gap-6">
            <div
              onMouseMove=${handleCardMouseMove}
              className="dashboard-card flex-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-sky-500/5 via-white to-emerald-500/5 dark:from-sky-500/10 dark:via-[#111827] dark:to-emerald-500/10 p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500">
                  <${Icon} name="sparkles" className="w-4 h-4" />
                </div>
                <span>Career Objective</span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                ${profile.career_objective}
              </p>

              <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800 grid grid-cols-2 gap-3">
                <div className="animated-subframe p-3 rounded-xl bg-white/70 dark:bg-[#0B1120] border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[11px] font-mono text-slate-500">Primary Stack</div>
                  <div className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white mt-0.5">
                    Python · SQL · Power BI
                  </div>
                </div>
                <div className="animated-subframe p-3 rounded-xl bg-white/70 dark:bg-[#0B1120] border border-slate-200/70 dark:border-slate-800">
                  <div className="text-[11px] font-mono text-slate-500">Core Strength</div>
                  <div className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white mt-0.5">
                    EDA & BI Automation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
