import React, { useState, useEffect } from "https://esm.sh/react@18.3.1";
import { html, Icon } from "../icons.js";
import { api, setToken } from "../api.js";

const EMPTY_PROJECT = {
  title: "",
  category: "Data Analytics",
  image_url: "/uploads/projects/business-opportunity.png",
  gallery_images: [],
  description: "",
  business_problem: "",
  objectives: [""],
  technologies: ["Python", "SQL", "Power BI"],
  key_features: [""],
  insights_outcomes: [""],
  github_url: "",
  linkedin_url: "",
  live_url: "",
  has_interactive_chart: false,
  display_order: 10,
};

const EMPTY_SKILL = {
  name: "",
  category: "Programming",
  proficiency: 80,
  icon_key: "code",
  display_order: 25,
};

const EMPTY_CERT = {
  title: "",
  issuer: "",
  issue_date: "",
  credential_id: "",
  description: "",
  file_url: "",
  file_type: "pdf",
  linkedin_url: "",
  github_url: "",
  category: "Certification",
  display_order: 10,
};

export function AdminDashboard({
  isOpen,
  onClose,
  isAdmin,
  onAuthChange,
  portfolio,
  onRefresh,
  onToast,
}) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState("projects");
  const [messages, setMessages] = useState([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);

  // Project form state
  const [editingProjId, setEditingProjId] = useState(null);
  const [projForm, setProjForm] = useState(EMPTY_PROJECT);
  const [savingProj, setSavingProj] = useState(false);

  // Skill form state
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [skillForm, setSkillForm] = useState(EMPTY_SKILL);

  // Cert form state
  const [editingCertId, setEditingCertId] = useState(null);
  const [certForm, setCertForm] = useState(EMPTY_CERT);

  // Profile form state
  const [profileForm, setProfileForm] = useState(null);

  useEffect(() => {
    if (portfolio?.profile && !profileForm) {
      setProfileForm({
        headline: portfolio.profile.headline || "",
        subtitle: portfolio.profile.subtitle || "",
        role_title: portfolio.profile.role_title || "",
        location: portfolio.profile.location || "",
        email: portfolio.profile.email || "",
        github_url: portfolio.profile.github_url || "",
        linkedin_url: portfolio.profile.linkedin_url || "",
        summary: portfolio.profile.summary || "",
        career_objective: portfolio.profile.career_objective || "",
      });
    }
  }, [portfolio]);

  const loadMessages = async () => {
    if (!isAdmin) return;
    setLoadingMsgs(true);
    try {
      const res = await api.listMessages();
      setMessages(res.messages || []);
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      setLoadingMsgs(false);
    }
  };

  useEffect(() => {
    if (isOpen && isAdmin) {
      loadMessages();
    }
  }, [isOpen, isAdmin]);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      const res = await api.adminLogin(username, password);
      setToken(res.token);
      setPassword("");
      onAuthChange(true);
      onToast("Logged in as Admin.", "success");
    } catch (err) {
      onToast(err.message || "Login failed.", "error");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setToken("");
    onAuthChange(false);
    onToast("Signed out of Admin session.", "success");
  };

  const handleProjImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await api.uploadProjectImage(file);
      setProjForm((p) => ({ ...p, image_url: res.image_url }));
      onToast("Project screenshot uploaded!", "success");
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      e.target.value = "";
    }
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    setSavingProj(true);
    const cleanPayload = {
      ...projForm,
      gallery_images: (projForm.gallery_images || []).map((s) => s.trim()).filter(Boolean),
      objectives: projForm.objectives.map((s) => s.trim()).filter(Boolean),
      technologies: projForm.technologies.map((s) => s.trim()).filter(Boolean),
      key_features: projForm.key_features.map((s) => s.trim()).filter(Boolean),
      insights_outcomes: projForm.insights_outcomes.map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingProjId) {
        await api.updateProject(editingProjId, cleanPayload);
        onToast("Project updated!", "success");
      } else {
        await api.createProject(cleanPayload);
        onToast("New project added!", "success");
      }
      setEditingProjId(null);
      setProjForm(EMPTY_PROJECT);
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      setSavingProj(false);
    }
  };

  const startEditProject = (p) => {
    setEditingProjId(p.id);
    setProjForm({
      title: p.title,
      category: p.category,
      image_url: p.image_url,
      gallery_images: p.gallery_images?.length ? p.gallery_images : [p.image_url],
      description: p.description,
      business_problem: p.business_problem,
      objectives: p.objectives?.length ? p.objectives : [""],
      technologies: p.technologies?.length ? p.technologies : [""],
      key_features: p.key_features?.length ? p.key_features : [""],
      insights_outcomes: p.insights_outcomes?.length ? p.insights_outcomes : [""],
      github_url: p.github_url || "",
      linkedin_url: p.linkedin_url || "",
      live_url: p.live_url || "",
      has_interactive_chart: Boolean(p.has_interactive_chart),
      display_order: p.display_order || 0,
    });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    try {
      await api.deleteProject(id);
      onToast("Project deleted.", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    try {
      if (editingSkillId) {
        await api.updateSkill(editingSkillId, skillForm);
        onToast("Skill updated!", "success");
      } else {
        await api.createSkill(skillForm);
        onToast("Skill added!", "success");
      }
      setEditingSkillId(null);
      setSkillForm(EMPTY_SKILL);
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleDeleteSkill = async (id) => {
    try {
      await api.deleteSkill(id);
      onToast("Skill deleted.", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleCertFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await api.uploadCertFile(file);
      setCertForm((c) => ({ ...c, file_url: res.file_url, file_type: res.file_type }));
      onToast("Certificate file uploaded!", "success");
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      e.target.value = "";
    }
  };

  const handleSaveCert = async (e) => {
    e.preventDefault();
    try {
      if (editingCertId) {
        await api.updateCert(editingCertId, certForm);
        onToast("Certification updated!", "success");
      } else {
        await api.createCert(certForm);
        onToast("Certification added!", "success");
      }
      setEditingCertId(null);
      setCertForm(EMPTY_CERT);
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleDeleteCert = async (id) => {
    if (!window.confirm("Delete this certification?")) return;
    try {
      await api.deleteCert(id);
      onToast("Certification deleted.", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await api.uploadResume(file);
      onToast("Active resume PDF replaced!", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    } finally {
      e.target.value = "";
    }
  };

  const handleToggleMsg = async (id) => {
    try {
      await api.toggleMessageRead(id);
      await loadMessages();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleDeleteMsg = async (id) => {
    try {
      await api.deleteMessage(id);
      onToast("Message deleted.", "success");
      await loadMessages();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.updateProfile(profileForm);
      onToast("Profile updated!", "success");
      await onRefresh();
    } catch (err) {
      onToast(err.message, "error");
    }
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return html`
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 glass-panel"
      onClick=${onClose}
    >
      <div
        className="animate-modal-in w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] shadow-2xl overflow-hidden"
        onClick=${(e) => e.stopPropagation()}
      >
        <!-- Header -->
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50 dark:bg-[#111827]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-500">
              <${Icon} name="shield" className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-slate-900 dark:text-white">
                Portfolio Admin Dashboard
              </h2>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                ${isAdmin
                  ? `Connected (${portfolio?.database_engine?.toUpperCase() || "DB"})`
                  : "Authentication required"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            ${isAdmin &&
            html`
              <button
                type="button"
                onClick=${handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 text-xs font-semibold"
              >
                <${Icon} name="log-out" className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            `}
            <button
              type="button"
              onClick=${onClose}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <${Icon} name="x" className="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- Body -->
        ${!isAdmin
          ? html`
              <div className="p-8 sm:p-12 flex items-center justify-center">
                <form
                  onSubmit=${handleLogin}
                  className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-1 text-center">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Admin Sign In
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Manage projects, screenshots, resume PDF, skills, certifications & messages.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Username
                    </label>
                    <input
                      type="text"
                      required
                      value=${username}
                      onInput=${(e) => setUsername(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value=${password}
                      onInput=${(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled=${loggingIn}
                    className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm transition-colors"
                  >
                    ${loggingIn ? "Signing In..." : "Sign In to Dashboard"}
                  </button>
                </form>
              </div>
            `
          : html`
              <div className="flex flex-col flex-1 overflow-hidden">
                <!-- Tabs -->
                <div className="px-6 pt-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2 bg-slate-50/70 dark:bg-[#111827]/70">
                  ${[
                    ["projects", `Projects (${portfolio.projects.length})`],
                    ["skills", `Skills (${portfolio.skills.length})`],
                    ["certifications", `Certifications (${portfolio.certifications.length})`],
                    ["resume", "Resume PDF"],
                    ["messages", `Messages (${messages.length}${unreadCount ? `, ${unreadCount} new` : ""})`],
                    ["profile", "Profile Info"],
                  ].map(
                    ([id, label]) => html`
                      <button
                        key=${id}
                        type="button"
                        onClick=${() => setTab(id)}
                        className=${`px-4 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition-colors ${
                          tab === id
                            ? "border-sky-500 text-sky-600 dark:text-sky-400 bg-white dark:bg-[#0D1322]"
                            : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                        }`}
                      >
                        ${label}
                      </button>
                    `
                  )}
                </div>

                <!-- Tab Content -->
                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                  ${tab === "projects" &&
                  html`
                    <div className="grid lg:grid-cols-12 gap-6">
                      <form
                        onSubmit=${handleSaveProject}
                        className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-5 space-y-3.5"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="font-display font-bold text-slate-900 dark:text-white">
                            ${editingProjId ? "Edit Project" : "Add New Project"}
                          </h3>
                          ${editingProjId &&
                          html`
                            <button
                              type="button"
                              onClick=${() => {
                                setEditingProjId(null);
                                setProjForm(EMPTY_PROJECT);
                              }}
                              className="text-xs text-sky-500 hover:underline"
                            >
                              Cancel Edit
                            </button>
                          `}
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Project Title"
                            value=${projForm.title}
                            onInput=${(e) => setProjForm({ ...projForm, title: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Category (e.g. Power BI & Analytics)"
                            value=${projForm.category}
                            onInput=${(e) => setProjForm({ ...projForm, category: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Image URL"
                            value=${projForm.image_url}
                            onInput=${(e) => setProjForm({ ...projForm, image_url: e.target.value })}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <label className="px-3 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold cursor-pointer hover:bg-slate-700 shrink-0">
                            Upload Screenshot
                            <input type="file" accept="image/*" className="hidden" onChange=${handleProjImageUpload} />
                          </label>
                        </div>

                        <textarea
                          rows="2"
                          placeholder="Dashboard Gallery Image URLs (one per line)"
                          value=${(projForm.gallery_images || []).join("\n")}
                          onInput=${(e) =>
                            setProjForm({ ...projForm, gallery_images: e.target.value.split("\n") })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <textarea
                          rows="2"
                          required
                          placeholder="Project Description"
                          value=${projForm.description}
                          onInput=${(e) => setProjForm({ ...projForm, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <textarea
                          rows="2"
                          placeholder="Business Problem"
                          value=${projForm.business_problem}
                          onInput=${(e) => setProjForm({ ...projForm, business_problem: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <input
                          type="text"
                          placeholder="Technologies (comma-separated: Python, SQL, Power BI)"
                          value=${projForm.technologies.join(", ")}
                          onInput=${(e) =>
                            setProjForm({ ...projForm, technologies: e.target.value.split(",") })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />

                        <textarea
                          rows="2"
                          placeholder="Objectives (one per line)"
                          value=${projForm.objectives.join("\n")}
                          onInput=${(e) =>
                            setProjForm({ ...projForm, objectives: e.target.value.split("\n") })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <textarea
                          rows="2"
                          placeholder="Key Features (one per line)"
                          value=${projForm.key_features.join("\n")}
                          onInput=${(e) =>
                            setProjForm({ ...projForm, key_features: e.target.value.split("\n") })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <textarea
                          rows="2"
                          placeholder="Key Insights & Outcomes (one per line)"
                          value=${projForm.insights_outcomes.join("\n")}
                          onInput=${(e) =>
                            setProjForm({ ...projForm, insights_outcomes: e.target.value.split("\n") })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>

                        <div className="grid sm:grid-cols-3 gap-3">
                          <input
                            type="url"
                            placeholder="GitHub Repository URL"
                            value=${projForm.github_url}
                            onInput=${(e) => setProjForm({ ...projForm, github_url: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <input
                            type="url"
                            placeholder="LinkedIn Post / Profile URL"
                            value=${projForm.linkedin_url}
                            onInput=${(e) => setProjForm({ ...projForm, linkedin_url: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <input
                            type="url"
                            placeholder="Live Demo URL (optional)"
                            value=${projForm.live_url}
                            onInput=${(e) => setProjForm({ ...projForm, live_url: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled=${savingProj}
                          className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold"
                        >
                          ${savingProj ? "Saving..." : editingProjId ? "Update Project" : "Create Project"}
                        </button>
                      </form>

                      <div className="lg:col-span-6 space-y-3">
                        <h3 className="font-display font-bold text-slate-900 dark:text-white">
                          Existing Projects
                        </h3>
                        ${portfolio.projects.map(
                          (p) => html`
                            <div
                              key=${p.id}
                              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-start justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="text-[11px] font-mono text-sky-500">${p.category}</div>
                                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                                  ${p.title}
                                </div>
                                <div className="text-xs text-slate-500 truncate mt-0.5">
                                  ${(p.technologies || []).join(" · ")}
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick=${() => startEditProject(p)}
                                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-sky-500"
                                >
                                  <${Icon} name="edit" className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick=${() => handleDeleteProject(p.id)}
                                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-rose-500 text-rose-500"
                                >
                                  <${Icon} name="trash" className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          `
                        )}
                      </div>
                    </div>
                  `}

                  ${tab === "skills" &&
                  html`
                    <div className="grid lg:grid-cols-12 gap-6">
                      <form
                        onSubmit=${handleSaveSkill}
                        className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-5 space-y-3.5 h-fit"
                      >
                        <h3 className="font-display font-bold text-slate-900 dark:text-white">
                          ${editingSkillId ? "Edit Skill" : "Add Skill"}
                        </h3>
                        <input
                          type="text"
                          required
                          placeholder="Skill Name (e.g. Power BI)"
                          value=${skillForm.name}
                          onInput=${(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <select
                          value=${skillForm.category}
                          onChange=${(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        >
                          ${[
                            "Programming",
                            "Python Libraries",
                            "Data Visualization",
                            "Database",
                            "Other Tools",
                            "Core Skills",
                          ].map((c) => html`<option key=${c} value=${c}>${c}</option>`)}
                        </select>
                        <div className="space-y-1">
                          <label className="text-xs font-mono text-slate-500">
                            Proficiency: ${skillForm.proficiency}%
                          </label>
                          <input
                            type="range"
                            min="20"
                            max="100"
                            value=${skillForm.proficiency}
                            onInput=${(e) =>
                              setSkillForm({ ...skillForm, proficiency: Number(e.target.value) })
                            }
                            className="w-full"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold"
                        >
                          ${editingSkillId ? "Update Skill" : "Add Skill"}
                        </button>
                      </form>

                      <div className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
                        ${portfolio.skills.map(
                          (s) => html`
                            <div
                              key=${s.id}
                              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-center justify-between gap-2"
                            >
                              <div>
                                <div className="text-[11px] font-mono text-sky-500">${s.category}</div>
                                <div className="font-semibold text-sm text-slate-900 dark:text-white">
                                  ${s.name} (${s.proficiency}%)
                                </div>
                              </div>
                              <div className="flex gap-1">
                                <button
                                  type="button"
                                  onClick=${() => {
                                    setEditingSkillId(s.id);
                                    setSkillForm({
                                      name: s.name,
                                      category: s.category,
                                      proficiency: s.proficiency,
                                      icon_key: s.icon_key,
                                      display_order: s.display_order,
                                    });
                                  }}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-500"
                                >
                                  <${Icon} name="edit" className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick=${() => handleDeleteSkill(s.id)}
                                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-rose-500"
                                >
                                  <${Icon} name="trash" className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          `
                        )}
                      </div>
                    </div>
                  `}

                  ${tab === "certifications" &&
                  html`
                    <div className="grid lg:grid-cols-12 gap-6">
                      <form
                        onSubmit=${handleSaveCert}
                        className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-5 space-y-3"
                      >
                        <h3 className="font-display font-bold text-slate-900 dark:text-white">
                          ${editingCertId ? "Edit Certification" : "Add Certification"}
                        </h3>
                        <input
                          type="text"
                          required
                          placeholder="Certification Title"
                          value=${certForm.title}
                          onInput=${(e) => setCertForm({ ...certForm, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="text"
                          required
                          placeholder="Issuer"
                          value=${certForm.issuer}
                          onInput=${(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            placeholder="Issue Date"
                            value=${certForm.issue_date}
                            onInput=${(e) => setCertForm({ ...certForm, issue_date: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Category"
                            value=${certForm.category}
                            onInput=${(e) => setCertForm({ ...certForm, category: e.target.value })}
                            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Credential ID (optional)"
                          value=${certForm.credential_id}
                          onInput=${(e) => setCertForm({ ...certForm, credential_id: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <textarea
                          rows="2"
                          required
                          placeholder="Description"
                          value=${certForm.description}
                          onInput=${(e) => setCertForm({ ...certForm, description: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        ></textarea>
                        <input
                          type="url"
                          placeholder="LinkedIn Certificate / Post URL"
                          value=${certForm.linkedin_url}
                          onInput=${(e) => setCertForm({ ...certForm, linkedin_url: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="File URL"
                            value=${certForm.file_url}
                            onInput=${(e) => setCertForm({ ...certForm, file_url: e.target.value })}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                          />
                          <label className="px-3 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold cursor-pointer">
                            Upload File
                            <input
                              type="file"
                              accept=".pdf,.png,.jpg,.jpeg,.docx"
                              className="hidden"
                              onChange=${handleCertFileUpload}
                            />
                          </label>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold"
                        >
                          ${editingCertId ? "Update Certification" : "Add Certification"}
                        </button>
                      </form>

                      <div className="lg:col-span-7 space-y-3">
                        ${portfolio.certifications.map(
                          (c) => html`
                            <div
                              key=${c.id}
                              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] flex items-start justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="text-[11px] font-mono text-amber-500">${c.category} · ${c.issue_date}</div>
                                <div className="font-semibold text-sm text-slate-900 dark:text-white">
                                  ${c.title}
                                </div>
                                <div className="text-xs text-slate-500">${c.issuer}</div>
                              </div>
                              <div className="flex gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick=${() => {
                                    setEditingCertId(c.id);
                                    setCertForm({
                                      title: c.title,
                                      issuer: c.issuer,
                                      issue_date: c.issue_date,
                                      credential_id: c.credential_id || "",
                                      description: c.description,
                                      file_url: c.file_url || "",
                                      file_type: c.file_type || "pdf",
                                      linkedin_url: c.linkedin_url || "",
                                      github_url: c.github_url || "",
                                      category: c.category || "Certification",
                                      display_order: c.display_order || 0,
                                    });
                                  }}
                                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-500"
                                >
                                  <${Icon} name="edit" className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick=${() => handleDeleteCert(c.id)}
                                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-rose-500"
                                >
                                  <${Icon} name="trash" className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          `
                        )}
                      </div>
                    </div>
                  `}

                  ${tab === "resume" &&
                  html`
                    <div className="max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-6 space-y-4">
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        Resume PDF Management
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        Active Resume: <span className="font-mono text-sky-500">${portfolio.resume?.filename}</span>
                      </p>
                      <label className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold cursor-pointer">
                        <${Icon} name="upload" className="w-4 h-4" />
                        <span>Upload & Activate New Resume PDF</span>
                        <input
                          type="file"
                          accept="application/pdf,.pdf"
                          className="hidden"
                          onChange=${handleResumeUpload}
                        />
                      </label>
                    </div>
                  `}

                  ${tab === "messages" &&
                  html`
                    <div className="space-y-3">
                      ${loadingMsgs
                        ? html`<p className="text-sm font-mono text-slate-400">Loading messages...</p>`
                        : messages.length === 0
                        ? html`<p className="text-sm text-slate-500">No contact messages yet.</p>`
                        : messages.map(
                            (m) => html`
                              <div
                                key=${m.id}
                                className=${`p-4 rounded-xl border ${
                                  m.is_read
                                    ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]"
                                    : "border-sky-500/40 bg-sky-500/5 dark:bg-sky-500/10"
                                } space-y-2`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div>
                                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                                      ${m.full_name}
                                    </span>
                                    <span className="text-xs text-sky-500 ml-2">${m.email}</span>
                                    <span className="text-[11px] font-mono text-slate-400 ml-2">
                                      ${m.created_at}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick=${() => handleToggleMsg(m.id)}
                                      className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                                    >
                                      ${m.is_read ? "Mark Unread" : "Mark Read"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick=${() => handleDeleteMsg(m.id)}
                                      className="p-1.5 rounded-lg border border-rose-500/30 text-rose-500"
                                    >
                                      <${Icon} name="trash" className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                  Subject: ${m.subject}
                                </div>
                                <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
                                  ${m.message}
                                </p>
                              </div>
                            `
                          )}
                    </div>
                  `}

                  ${tab === "profile" &&
                  profileForm &&
                  html`
                    <form
                      onSubmit=${handleSaveProfile}
                      className="max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111827] p-6 space-y-4"
                    >
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        Update Profile Details
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value=${profileForm.headline}
                          onInput=${(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                          placeholder="Main Headline"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="text"
                          value=${profileForm.subtitle}
                          onInput=${(e) => setProfileForm({ ...profileForm, subtitle: e.target.value })}
                          placeholder="Subtitle"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="text"
                          value=${profileForm.role_title}
                          onInput=${(e) => setProfileForm({ ...profileForm, role_title: e.target.value })}
                          placeholder="Role Title"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="text"
                          value=${profileForm.location}
                          onInput=${(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                          placeholder="Location"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="email"
                          value=${profileForm.email}
                          onInput=${(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          placeholder="Email"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                        <input
                          type="url"
                          value=${profileForm.github_url}
                          onInput=${(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                          placeholder="GitHub URL"
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                        />
                      </div>
                      <input
                        type="url"
                        value=${profileForm.linkedin_url}
                        onInput=${(e) => setProfileForm({ ...profileForm, linkedin_url: e.target.value })}
                        placeholder="LinkedIn URL"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                      />
                      <textarea
                        rows="3"
                        value=${profileForm.summary}
                        onInput=${(e) => setProfileForm({ ...profileForm, summary: e.target.value })}
                        placeholder="Professional Summary"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                      ></textarea>
                      <textarea
                        rows="3"
                        value=${profileForm.career_objective}
                        onInput=${(e) =>
                          setProfileForm({ ...profileForm, career_objective: e.target.value })
                        }
                        placeholder="Career Objective"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-xs"
                      ></textarea>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold"
                      >
                        Save Profile Changes
                      </button>
                    </form>
                  `}
                </div>
              </div>
            `}
      </div>
    </div>
  `;
}
