import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { handleCardMouseMove } from "../effects.js";

function FarmInteractiveCharts({ farmData, dark }) {
  const farmCanvasRef = useRef(null);
  const cropCanvasRef = useRef(null);
  const statusCanvasRef = useRef(null);
  const chartsRef = useRef([]);

  useEffect(() => {
    if (!farmData?.available || !window.Chart) return;
    chartsRef.current.forEach((c) => c.destroy());
    chartsRef.current = [];

    const tickColor = dark ? "#94A3B8" : "#475569";
    const gridColor = dark ? "rgba(148,163,184,0.1)" : "rgba(15,23,42,0.06)";

    if (farmCanvasRef.current) {
      chartsRef.current.push(
        new window.Chart(farmCanvasRef.current.getContext("2d"), {
          type: "bar",
          data: {
            labels: farmData.by_farm.map((f) => `${f.farm} (${f.location})`),
            datasets: [
              {
                label: "Total Yield (kg)",
                data: farmData.by_farm.map((f) => f.total_yield),
                backgroundColor: ["#10B981", "#0EA5E9", "#38BDF8"],
                borderRadius: 8,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
              y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
            },
          },
        })
      );
    }

    if (cropCanvasRef.current) {
      chartsRef.current.push(
        new window.Chart(cropCanvasRef.current.getContext("2d"), {
          type: "bar",
          data: {
            labels: farmData.by_crop.map((c) => `${c.crop} (${c.category})`),
            datasets: [
              {
                label: "Yield (kg)",
                data: farmData.by_crop.map((c) => c.total_yield),
                backgroundColor: ["#10B981", "#34D399", "#38BDF8", "#F59E0B"],
                borderRadius: 8,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
              y: { grid: { color: gridColor }, ticks: { color: tickColor, font: { size: 11 } } },
            },
          },
        })
      );
    }

    if (statusCanvasRef.current) {
      chartsRef.current.push(
        new window.Chart(statusCanvasRef.current.getContext("2d"), {
          type: "doughnut",
          data: {
            labels: farmData.status_split.map((s) => s.status),
            datasets: [
              {
                data: farmData.status_split.map((s) => s.count),
                backgroundColor: ["#10B981", "#F59E0B", "#38BDF8", "#EF4444"],
                borderWidth: 0,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "62%",
            plugins: {
              legend: {
                position: "bottom",
                labels: { color: tickColor, boxWidth: 10, font: { size: 11 } },
              },
            },
          },
        })
      );
    }

    return () => {
      chartsRef.current.forEach((c) => c.destroy());
      chartsRef.current = [];
    };
  }, [farmData, dark]);

  if (!farmData?.available) return null;

  return html`
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-mono text-slate-500">Total Harvest Yield</div>
          <div className="font-display text-xl font-bold text-emerald-500">
            ${farmData.summary.total_yield_kg.toLocaleString()} kg
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-mono text-slate-500">Activity Records</div>
          <div className="font-display text-xl font-bold text-sky-500">
            ${farmData.summary.total_records}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-mono text-slate-500">Avg Temperature</div>
          <div className="font-display text-xl font-bold text-amber-500">
            ${farmData.summary.avg_temp_c} °C
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-mono text-slate-500">Avg Water / Activity</div>
          <div className="font-display text-xl font-bold text-indigo-400">
            ${farmData.summary.avg_water_l} L
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Total Yield by Farm
          </div>
          <div className="h-44 relative"><canvas ref=${farmCanvasRef}></canvas></div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Total Yield by Crop
          </div>
          <div className="h-44 relative"><canvas ref=${cropCanvasRef}></canvas></div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Activity Status Distribution
          </div>
          <div className="h-44 relative"><canvas ref=${statusCanvasRef}></canvas></div>
        </div>
      </div>
    </div>
  `;
}

export function Projects({ projects, farmData, dark }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [modalTab, setModalTab] = useState("overview");
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visibleProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const openProject = (project) => {
    setSelected(project);
    setModalTab("overview");
    setActiveImageIdx(0);
  };

  return html`
    <section id="projects" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
              03 // Analytical Case Studies
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Real-world data analytics, automation, and business intelligence solutions spanning Python, SQL, Excel, and Power BI.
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

        <div className="grid md:grid-cols-2 gap-7">
          ${visibleProjects.map(
            (project, idx) => html`
              <article
                key=${project.id}
                onMouseMove=${handleCardMouseMove}
                className=${`reveal reveal-delay-${(idx % 2) + 1} dashboard-card flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden shadow-sm hover:border-sky-500/50`}
              >
                <div
                  onClick=${() => openProject(project)}
                  className="relative aspect-[16/9] bg-[#0B1120] overflow-hidden cursor-pointer group"
                >
                  <img
                    src=${project.image_url}
                    alt=${project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700 text-sky-300 text-[11px] font-mono">
                      ${project.category}
                    </span>
                    ${project.has_interactive_chart &&
                    html`
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono">
                        Live Charts
                      </span>
                    `}
                  </div>
                  ${(project.gallery_images?.length || 0) > 1 &&
                  html`
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700 text-slate-200 text-[11px] font-mono">
                      ${project.gallery_images.length} Views
                    </span>
                  `}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3
                      onClick=${() => openProject(project)}
                      className="font-display text-xl font-bold text-slate-900 dark:text-white hover:text-sky-500 cursor-pointer transition-colors"
                    >
                      ${project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      ${project.description}
                    </p>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200/80 dark:border-slate-800">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Business Problem
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2">
                        ${project.business_problem}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      ${(project.technologies || []).map(
                        (tech) => html`
                          <span
                            key=${tech}
                            className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300 text-[11px] font-mono"
                          >
                            ${tech}
                          </span>
                        `
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick=${() => openProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold transition-colors"
                    >
                      <${Icon} name="eye" className="w-3.5 h-3.5" />
                      <span>Case Study & Insights</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      ${project.github_url &&
                      html`
                        <a
                          href=${project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                        >
                          <${Icon} name="github" className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      `}
                      ${project.linkedin_url &&
                      html`
                        <a
                          href=${project.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold transition-colors"
                        >
                          <${Icon} name="linkedin" className="w-3.5 h-3.5" />
                          <span>LinkedIn</span>
                        </a>
                      `}
                      ${project.live_url &&
                      html`
                        <a
                          href=${project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
                        >
                          <${Icon} name="external-link" className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      `}
                    </div>
                  </div>
                </div>
              </article>
            `
          )}
        </div>
      </div>

      <!-- Case Study Detail Modal -->
      ${selected &&
      html`
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 glass-panel"
          onClick=${() => setSelected(null)}
        >
          <div
            className="animate-modal-in w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-2xl"
            onClick=${(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#111827]/95 glass-panel">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-sky-500">
                  ${selected.category}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  ${selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick=${() => setSelected(null)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <${Icon} name="x" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              ${selected.has_interactive_chart &&
              farmData?.available &&
              html`
                <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <button
                    type="button"
                    onClick=${() => setModalTab("overview")}
                    className=${`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                      modalTab === "overview"
                        ? "bg-sky-500 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    Case Study & Screenshot
                  </button>
                  <button
                    type="button"
                    onClick=${() => setModalTab("live")}
                    className=${`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                      modalTab === "live"
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    Interactive Live Dataset Charts
                  </button>
                </div>
              `}

              ${modalTab === "live" && selected.has_interactive_chart
                ? html`<${FarmInteractiveCharts} farmData=${farmData} dark=${dark} />`
                : (() => {
                    const gallery = selected.gallery_images?.length
                      ? selected.gallery_images
                      : [selected.image_url];
                    const activeSrc = gallery[activeImageIdx] || selected.image_url;
                    return html`
                      <div className="space-y-3">
                        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#0B1120]">
                          <img
                            src=${activeSrc}
                            alt=${`${selected.title} - View ${activeImageIdx + 1}`}
                            className="w-full max-h-[420px] object-contain mx-auto"
                          />
                        </div>
                        ${gallery.length > 1 &&
                        html`
                          <div className="flex flex-wrap items-center gap-2.5">
                            ${gallery.map(
                              (imgUrl, imgIdx) => html`
                                <button
                                  key=${`${imgUrl}-${imgIdx}`}
                                  type="button"
                                  onClick=${() => setActiveImageIdx(imgIdx)}
                                  className=${`group flex items-center gap-2 p-1.5 pr-3 rounded-xl border text-xs font-mono transition-all ${
                                    activeImageIdx === imgIdx
                                      ? "border-sky-500 bg-sky-500/15 text-sky-400"
                                      : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] text-slate-500 dark:text-slate-400 hover:border-sky-500/50"
                                  }`}
                                >
                                  <img
                                    src=${imgUrl}
                                    alt=${`Dashboard View ${imgIdx + 1}`}
                                    className="w-12 h-7 object-cover rounded-lg border border-slate-700/60"
                                  />
                                  <span>View ${imgIdx + 1}</span>
                                </button>
                              `
                            )}
                          </div>
                        `}
                      </div>
                    `;
                  })()}

              <div className="grid md:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-sky-500">
                    Business Problem
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    ${selected.business_problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-500">
                    Objectives
                  </div>
                  <ul className="space-y-1.5">
                    ${(selected.objectives || []).map(
                      (o, i) => html`
                        <li key=${i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <${Icon} name="check-circle" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>${o}</span>
                        </li>
                      `
                    )}
                  </ul>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-indigo-400">
                    Key Features
                  </div>
                  <ul className="space-y-1.5">
                    ${(selected.key_features || []).map(
                      (f, i) => html`
                        <li key=${i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0"></span>
                          <span>${f}</span>
                        </li>
                      `
                    )}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-500">
                    Key Insights & Outcomes
                  </div>
                  <ul className="space-y-1.5">
                    ${(selected.insights_outcomes || []).map(
                      (ins, i) => html`
                        <li key=${i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <${Icon} name="sparkles" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>${ins}</span>
                        </li>
                      `
                    )}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  ${(selected.technologies || []).map(
                    (t) => html`
                      <span
                        key=${t}
                        className="px-2.5 py-1 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-300 text-xs font-mono"
                      >
                        ${t}
                      </span>
                    `
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  ${selected.github_url &&
                  html`
                    <a
                      href=${selected.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700 transition-colors"
                    >
                      <${Icon} name="github" className="w-4 h-4" />
                      <span>View Source on GitHub</span>
                    </a>
                  `}
                  ${selected.linkedin_url &&
                  html`
                    <a
                      href=${selected.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/15 border border-blue-500/40 text-blue-600 dark:text-blue-300 text-xs font-semibold hover:bg-blue-600/25 transition-colors"
                    >
                      <${Icon} name="linkedin" className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  `}
                  ${selected.live_url &&
                  html`
                    <a
                      href=${selected.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-semibold hover:bg-emerald-600 transition-colors"
                    >
                      <${Icon} name="external-link" className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </a>
                  `}
                </div>
              </div>
            </div>
          </div>
        </div>
      `}
    </section>
  `;
}
