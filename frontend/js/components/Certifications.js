import React, { useState } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { api } from "../api.js";
import { handleCardMouseMove } from "../effects.js";

export function Certifications({ certifications }) {
  const [filter, setFilter] = useState("All");
  const [previewCert, setPreviewCert] = useState(null);
  const [docxData, setDocxData] = useState(null);
  const [loadingDocx, setLoadingDocx] = useState(false);

  const categories = ["All", ...Array.from(new Set(certifications.map((c) => c.category || "Certification")))];
  const visible =
    filter === "All"
      ? certifications
      : certifications.filter((c) => (c.category || "Certification") === filter);

  const openPreview = async (cert) => {
    setPreviewCert(cert);
    setDocxData(null);
    if (cert.file_type === "docx") {
      setLoadingDocx(true);
      try {
        const res = await api.getDocxPreview(cert.id);
        setDocxData(res);
      } catch (err) {
        setDocxData({ paragraphs: [err.message] });
      } finally {
        setLoadingDocx(false);
      }
    }
  };

  return html`
    <section id="certifications" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
              05 // Verified Credentials & Achievements
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Certifications & Recognition
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Internship credentials, technical certifications, conference paper presentation, and project competition records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            ${categories.map(
              (cat) => html`
                <button
                  key=${cat}
                  type="button"
                  onClick=${() => setFilter(cat)}
                  className=${`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    filter === cat
                      ? "bg-sky-500 text-white shadow-md shadow-sky-500/25"
                      : "bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500/50"
                  }`}
                >
                  ${cat}
                </button>
              `
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${visible.map(
            (cert, idx) => html`
              <article
                key=${cert.id}
                onMouseMove=${handleCardMouseMove}
                className=${`reveal reveal-delay-${(idx % 3) + 1} dashboard-card flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden`}
              >
                ${cert.file_type === "image" && cert.file_url
                  ? html`
                      <div
                        onClick=${() => openPreview(cert)}
                        className="relative aspect-[16/10] bg-slate-100 dark:bg-[#0B1120] overflow-hidden cursor-pointer group border-b border-slate-200 dark:border-slate-800"
                      >
                        <img
                          src=${cert.file_url}
                          alt=${cert.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 text-sky-300 text-[11px] font-mono border border-slate-700">
                          ${cert.category || "Certification"}
                        </span>
                      </div>
                    `
                  : null}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    ${cert.file_type !== "image" &&
                    html`
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 shrink-0">
                          <${Icon} name="award" className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-mono">
                          ${cert.category || "Certification"}
                        </span>
                      </div>
                    `}

                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug">
                      ${cert.title}
                    </h3>

                    <div className="text-xs font-medium text-sky-600 dark:text-sky-400">
                      ${cert.issuer}
                    </div>

                    <div className="flex flex-wrap gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>${cert.issue_date}</span>
                      ${cert.credential_id &&
                      html`
                        <span>• ID: ${cert.credential_id}</span>
                      `}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      ${cert.description}
                    </p>
                  </div>

                  ${(cert.file_url || cert.linkedin_url || cert.github_url) &&
                  html`
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                      ${cert.file_url &&
                      html`
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick=${() => openPreview(cert)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-600 dark:text-sky-400 text-xs font-semibold hover:bg-sky-500/20 transition-colors"
                          >
                            <${Icon} name="eye" className="w-3.5 h-3.5" />
                            <span>View Certificate</span>
                          </button>

                          <a
                            href=${cert.file_url}
                            download
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-emerald-500 transition-colors"
                          >
                            <${Icon} name="download" className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Download</span>
                          </a>
                        </div>
                      `}

                      ${(cert.linkedin_url || cert.github_url) &&
                      html`
                        <div className="flex flex-wrap items-center gap-2">
                          ${cert.linkedin_url &&
                          html`
                            <a
                              href=${cert.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors"
                            >
                              <${Icon} name="linkedin" className="w-3.5 h-3.5" />
                              <span>LinkedIn</span>
                            </a>
                          `}
                          ${cert.github_url &&
                          html`
                            <a
                              href=${cert.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-sky-500 transition-colors"
                            >
                              <${Icon} name="github" className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                            </a>
                          `}
                        </div>
                      `}
                    </div>
                  `}
                </div>
              </article>
            `
          )}
        </div>
      </div>

      <!-- Certificate Preview Modal -->
      ${previewCert &&
      html`
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 glass-panel"
          onClick=${() => setPreviewCert(null)}
        >
          <div
            className="animate-modal-in w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-2xl overflow-hidden"
            onClick=${(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono text-sky-500">${previewCert.issuer}</div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white">
                  ${previewCert.title}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                ${previewCert.linkedin_url &&
                html`
                  <a
                    href=${previewCert.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-blue-300 text-xs font-semibold hover:bg-blue-500/25"
                  >
                    <${Icon} name="linkedin" className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                `}
                ${previewCert.github_url &&
                html`
                  <a
                    href=${previewCert.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-sky-500"
                  >
                    <${Icon} name="github" className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                `}
                <a
                  href=${previewCert.file_url}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold"
                >
                  <${Icon} name="download" className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick=${() => setPreviewCert(null)}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <${Icon} name="x" className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto flex-1 bg-slate-100 dark:bg-[#090E1A]">
              ${previewCert.file_type === "image" &&
              html`
                <img
                  src=${previewCert.file_url}
                  alt=${previewCert.title}
                  className="max-h-[72vh] mx-auto rounded-xl shadow-lg"
                />
              `}
              ${previewCert.file_type === "pdf" &&
              html`
                <iframe
                  src=${previewCert.file_url}
                  title=${previewCert.title}
                  className="w-full h-[72vh] rounded-xl border-0 bg-white"
                ></iframe>
              `}
              ${previewCert.file_type === "docx" &&
              html`
                <div className="max-w-2xl mx-auto rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-3">
                  ${loadingDocx
                    ? html`<p className="text-sm font-mono text-slate-400">Extracting document contents...</p>`
                    : (docxData?.paragraphs || []).map(
                        (p, idx) => html`
                          <p
                            key=${idx}
                            className=${idx === 0
                              ? "font-display font-bold text-lg text-sky-500"
                              : "text-sm text-slate-700 dark:text-slate-300 leading-relaxed"}
                          >
                            ${p}
                          </p>
                        `
                      )}
                </div>
              `}
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}
