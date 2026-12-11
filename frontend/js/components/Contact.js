import React from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { handleCardMouseMove } from "../effects.js?v=2";

export function Contact({ profile, onToast }) {
  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    onToast("Email copied to clipboard!", "success");
  };

  return html`
    <section id="contact" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0B1120]/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="reveal text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
            06 // Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Let's Connect &amp; Collaborate
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Open to entry-level Data Analyst, Python, SQL, and Power BI opportunities. Reach out directly via email or connect on GitHub and LinkedIn.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 reveal reveal-delay-1">
          <div
            onMouseMove=${handleCardMouseMove}
            className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500 shrink-0">
                <${Icon} name="mail" className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Email</div>
                <a
                  href=${`mailto:${profile.email}`}
                  className="font-semibold text-sm text-slate-900 dark:text-white hover:text-sky-500 truncate block"
                >
                  ${profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick=${copyEmail}
              title="Copy email"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-slate-500 hover:text-sky-500"
            >
              <${Icon} name="copy" className="w-4 h-4" />
            </button>
          </div>

          <a
            href=${profile.github_url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove=${handleCardMouseMove}
            className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex items-center justify-between gap-4 hover:border-sky-500/50"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-slate-500/10 border border-slate-500/30 flex items-center justify-center text-slate-700 dark:text-slate-200 shrink-0">
                <${Icon} name="github" className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">GitHub</div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                  github.com/rohitgaikwad-it
                </div>
              </div>
            </div>
            <${Icon} name="external-link" className="w-4 h-4 text-slate-400 shrink-0" />
          </a>

          <a
            href=${profile.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove=${handleCardMouseMove}
            className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex items-center justify-between gap-4 hover:border-sky-500/50"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-500 shrink-0">
                <${Icon} name="linkedin" className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">LinkedIn</div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                  linkedin.com/in/rohit-gaikwad-79a1a1431
                </div>
              </div>
            </div>
            <${Icon} name="external-link" className="w-4 h-4 text-slate-400 shrink-0" />
          </a>

          <div
            onMouseMove=${handleCardMouseMove}
            className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shrink-0">
              <${Icon} name="map-pin" className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Location</div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white">
                ${profile.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
