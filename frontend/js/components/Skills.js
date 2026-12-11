import React, { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { handleCardMouseMove } from "../effects.js?v=2";

const CATEGORY_ORDER = [
  "All",
  "Programming",
  "Python Libraries",
  "Data Visualization",
  "Database",
  "Other Tools",
  "Core Skills",
];

const CATEGORY_COLORS = {
  Programming: "from-sky-500 to-cyan-400",
  "Python Libraries": "from-indigo-500 to-sky-400",
  "Data Visualization": "from-emerald-500 to-teal-400",
  Database: "from-amber-500 to-orange-400",
  "Other Tools": "from-violet-500 to-purple-400",
  "Core Skills": "from-cyan-500 to-emerald-400",
};

export function Skills({ skills, dark }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const categories = CATEGORY_ORDER.filter(
    (c) => c === "All" || skills.some((s) => s.category === c)
  );
  // Include any extra admin-added categories
  skills.forEach((s) => {
    if (!categories.includes(s.category)) categories.push(s.category);
  });

  const filtered =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  useEffect(() => {
    if (!canvasRef.current || !window.Chart || skills.length === 0) return;

    const grouped = {};
    skills.forEach((s) => {
      if (!grouped[s.category]) grouped[s.category] = [];
      grouped[s.category].push(s.proficiency);
    });
    const labels = Object.keys(grouped);
    const avgs = labels.map((l) =>
      Math.round(grouped[l].reduce((a, b) => a + b, 0) / grouped[l].length)
    );

    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Category Average (%)",
            data: avgs,
            backgroundColor: [
              "rgba(14, 165, 233, 0.8)",
              "rgba(99, 102, 241, 0.8)",
              "rgba(16, 185, 129, 0.8)",
              "rgba(245, 158, 11, 0.8)",
              "rgba(139, 92, 246, 0.8)",
              "rgba(6, 182, 212, 0.8)",
            ],
            borderRadius: 8,
            borderSkipped: false,
          },
        ],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => ` ${item.raw}% proficiency index`,
            },
          },
        },
        scales: {
          x: {
            min: 0,
            max: 100,
            grid: { color: dark ? "rgba(148,163,184,0.1)" : "rgba(15,23,42,0.06)" },
            ticks: { color: dark ? "#94A3B8" : "#475569", font: { size: 11 } },
          },
          y: {
            grid: { display: false },
            ticks: { color: dark ? "#E2E8F0" : "#1E293B", font: { size: 11, weight: "600" } },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, [skills, dark]);

  return html`
    <section id="skills" className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0B1120]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-500">
              02 // Technical Stack & Competencies
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              End-to-end analytics toolkit spanning Python data processing, relational SQL querying, Power BI modeling, and workflow automation.
            </p>
          </div>

          <!-- Category Filter Pills -->
          <div className="flex flex-wrap gap-2">
            ${categories.map(
              (cat) => html`
                <button
                  key=${cat}
                  type="button"
                  onClick=${() => setSelectedCategory(cat)}
                  className=${`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedCategory === cat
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

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <!-- Skills Grid -->
          <div className="lg:col-span-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            ${filtered.map(
              (skill) => html`
                <div
                  key=${skill.id}
                  onMouseMove=${handleCardMouseMove}
                  className="dashboard-card rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                      ${skill.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                      ${skill.proficiency}%
                    </span>
                  </div>
                  <div className="font-display font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    ${skill.name}
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className=${`skill-bar-fill h-full rounded-full bg-gradient-to-r ${
                        CATEGORY_COLORS[skill.category] || "from-sky-500 to-emerald-400"
                      }`}
                      style=${{ width: `${skill.proficiency}%` }}
                    ></div>
                  </div>
                </div>
              `
            )}
          </div>

          <!-- Skill Category Summary Chart -->
          <div
            onMouseMove=${handleCardMouseMove}
            className="reveal reveal-delay-2 dashboard-card lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-500">
                  Visual Breakdown
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white">
                  Capability Index by Domain
                </h3>
              </div>
              <${Icon} name="bar-chart" className="w-5 h-5 text-sky-500" />
            </div>
            <div className="h-64 relative">
              <canvas ref=${canvasRef}></canvas>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dynamically calculated from database skill entries (editable in Admin Dashboard).
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}
