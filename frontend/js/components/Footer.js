import React from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";

export function Footer({ profile, dbEngine }) {
  return html`
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070B14] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          © 2026 <span className="font-semibold text-slate-900 dark:text-white">${profile.full_name}</span> · Data Analyst Portfolio
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <${Icon} name="database" className="w-3.5 h-3.5 text-emerald-500" />
            <span>Engine: ${dbEngine?.toUpperCase() || "DB"}</span>
          </span>
          <a href=${profile.github_url} target="_blank" rel="noopener noreferrer" className="hover:text-sky-500">
            GitHub
          </a>
          <a href=${profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-sky-500">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  `;
}
