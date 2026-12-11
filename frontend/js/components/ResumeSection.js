import React, { useState } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { api } from "../api.js";
import { AnimatedProjectFrameDecor, AnimatedFrameCorners } from "../effects.js?v=2";

export function ResumeSection({ resume, isAdmin, onOpenAdmin, onRefresh, onToast }) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isAdmin) {
      onToast("Please sign in to Admin to replace the resume PDF.", "error");
      onOpenAdmin();
      return;
    }
    setUploading(true);
    try {
      await api.uploadResume(file);
      onToast("Resume PDF updated successfully!", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const sizeKb = resume?.file_size ? Math.round(resume.file_size / 1024) : 0;

  return html`
    <section id="resume" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0B1120]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
              04 // Curriculum Vitae
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Resume & Credentials
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Preview the latest uploaded resume directly below or download a PDF copy. Admins can upload a replacement PDF at any time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/api/resume/download"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-sm font-semibold shadow-lg shadow-emerald-500/20 transition-all"
            >
              <${Icon} name="download" className="w-4 h-4" />
              <span>Download Resume PDF</span>
            </a>

            <label
              className=${`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                uploading
                  ? "opacity-60 pointer-events-none"
                  : "border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111827] hover:border-sky-500 text-slate-700 dark:text-slate-200"
              }`}
            >
              <${Icon} name="upload" className="w-4 h-4 text-sky-500" />
              <span>${uploading ? "Uploading..." : isAdmin ? "Replace Resume PDF" : "Upload / Replace (Admin)"}</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange=${handleFileChange}
              />
            </label>
          </div>
        </div>

        <div className="reveal reveal-delay-1 animated-panel-frame rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#0D1322]">
            <div className="flex items-center gap-2.5">
              <${Icon} name="file-text" className="w-4 h-4 text-sky-500" />
              <span className="font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                ${resume?.filename || "Rohit_Resume.pdf"}
              </span>
              ${sizeKb > 0 &&
              html`
                <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  ${sizeKb} KB
                </span>
              `}
            </div>
            ${resume?.file_url &&
            html`
              <a
                href=${resume.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 hover:underline"
              >
                <span>Open Fullscreen</span>
                <${Icon} name="external-link" className="w-3.5 h-3.5" />
              </a>
            `}
          </div>

          ${resume?.file_url
            ? html`
                <div className="p-3 sm:p-4 bg-[#0B1120]">
                  <div className="project-frame-outer">
                    <${AnimatedProjectFrameDecor} />
                    <div className="project-frame-inner">
                      <div className="relative w-full h-[640px] bg-slate-200 dark:bg-slate-900">
                        <iframe
                          src=${`${resume.file_url}#view=FitH`}
                          title="Rohit Gaikwad Resume Preview"
                          className="w-full h-full border-0 relative z-10"
                        ></iframe>
                        <${AnimatedFrameCorners} />
                      </div>
                    </div>
                  </div>
                </div>
              `
            : html`
                <div className="p-12 text-center text-slate-500">
                  No resume PDF is currently uploaded.
                </div>
              `}
        </div>
      </div>
    </section>
  `;
}
