import React, { useState, useEffect, useCallback } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import { html, Icon } from "./icons.js";
import { api, getToken, setToken } from "./api.js";
import { Navbar } from "./components/Navbar.js";
import { Hero } from "./components/Hero.js";
import { About } from "./components/About.js";
import { Skills } from "./components/Skills.js";
import { Projects } from "./components/Projects.js";
import { ResumeSection } from "./components/ResumeSection.js";
import { Certifications } from "./components/Certifications.js";
import { Contact } from "./components/Contact.js";
import { Footer } from "./components/Footer.js";
import { AdminDashboard } from "./components/AdminDashboard.js";
import { useScrollReveal, ScrollEnhancements } from "./effects.js";

function App() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );
  const [portfolio, setPortfolio] = useState(null);
  const [farmData, setFarmData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3400 ? null : prev));
    }, 3600);
  }, []);

  const loadData = useCallback(async () => {
    try {
      const [pRes, fRes] = await Promise.all([
        api.getPortfolio(),
        api.getFarmAnalytics().catch(() => null),
      ]);
      setPortfolio(pRes);
      setFarmData(fRes);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load portfolio data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    if (getToken()) {
      api
        .adminMe()
        .then(() => setIsAdmin(true))
        .catch(() => {
          setToken("");
          setIsAdmin(false);
        });
    }
  }, [loadData]);

  useScrollReveal([portfolio, loading]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
    }
  };

  if (loading) {
    return html`
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-xl border-2 border-sky-500 border-t-transparent animate-spin"></div>
        <p className="text-sm font-mono text-slate-500 dark:text-slate-400">
          Loading portfolio workspace...
        </p>
      </div>
    `;
  }

  if (error || !portfolio) {
    return html`
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center space-y-3">
          <h1 className="font-display font-bold text-lg text-rose-500">Connection Error</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">${error}</p>
          <button
            type="button"
            onClick=${loadData}
            className="px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    `;
  }

  const stats = {
    projectsCount: portfolio.projects.length,
    skillsCount: portfolio.skills.length,
    certsCount: portfolio.certifications.length,
  };

  return html`
    <div className="min-h-screen flex flex-col">
      <${ScrollEnhancements} />
      <${Navbar}
        dark=${dark}
        onToggleTheme=${toggleTheme}
        isAdmin=${isAdmin}
        onOpenAdmin=${() => setAdminOpen(true)}
      />

      <main className="flex-1">
        <${Hero} profile=${portfolio.profile} stats=${stats} farmSummary=${farmData} />
        <${About} profile=${portfolio.profile} />
        <${Skills} skills=${portfolio.skills} dark=${dark} />
        <${Projects} projects=${portfolio.projects} farmData=${farmData} dark=${dark} />
        <${ResumeSection}
          resume=${portfolio.resume}
          isAdmin=${isAdmin}
          onOpenAdmin=${() => setAdminOpen(true)}
          onRefresh=${loadData}
          onToast=${showToast}
        />
        <${Certifications} certifications=${portfolio.certifications} />
        <${Contact} profile=${portfolio.profile} onToast=${showToast} />
      </main>

      <${Footer} profile=${portfolio.profile} dbEngine=${portfolio.database_engine} />

      <${AdminDashboard}
        isOpen=${adminOpen}
        onClose=${() => setAdminOpen(false)}
        isAdmin=${isAdmin}
        onAuthChange=${setIsAdmin}
        portfolio=${portfolio}
        onRefresh=${loadData}
        onToast=${showToast}
      />

      ${toast &&
      html`
        <div className="fixed bottom-5 right-5 z-[60] max-w-sm">
          <div
            className=${`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${
              toast.type === "error"
                ? "bg-rose-950/95 border-rose-500/50 text-rose-100"
                : "bg-slate-900/95 border-emerald-500/50 text-emerald-100"
            }`}
          >
            <${Icon}
              name=${toast.type === "error" ? "x" : "check-circle"}
              className=${`w-4 h-4 shrink-0 ${
                toast.type === "error" ? "text-rose-400" : "text-emerald-400"
              }`}
            />
            <span>${toast.message}</span>
          </div>
        </div>
      `}
    </div>
  `;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
