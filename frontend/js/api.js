const TOKEN_KEY = "rohit_portfolio_admin_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = getToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (options.body && !(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(url, { ...options, headers });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { error: text || "Unexpected server response" };
  }

  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.details = data.details;
    throw err;
  }
  return data;
}

export const api = {
  getPortfolio: () => request("/api/portfolio"),
  getFarmAnalytics: () => request("/api/farm-analytics"),
  getDocxPreview: (certId) => request(`/api/certificates/${certId}/docx-preview`),
  submitContact: (payload) =>
    request("/api/contact", { method: "POST", body: JSON.stringify(payload) }),

  adminLogin: (username, password) =>
    request("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  adminMe: () => request("/api/admin/me"),
  updateProfile: (payload) =>
    request("/api/admin/profile", { method: "PUT", body: JSON.stringify(payload) }),

  createProject: (payload) =>
    request("/api/admin/projects", { method: "POST", body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/api/admin/projects/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteProject: (id) =>
    request(`/api/admin/projects/${id}`, { method: "DELETE" }),
  uploadProjectImage: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return request("/api/admin/projects/upload-image", { method: "POST", body: fd });
  },

  createSkill: (payload) =>
    request("/api/admin/skills", { method: "POST", body: JSON.stringify(payload) }),
  updateSkill: (id, payload) =>
    request(`/api/admin/skills/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteSkill: (id) =>
    request(`/api/admin/skills/${id}`, { method: "DELETE" }),

  createCert: (payload) =>
    request("/api/admin/certifications", { method: "POST", body: JSON.stringify(payload) }),
  updateCert: (id, payload) =>
    request(`/api/admin/certifications/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteCert: (id) =>
    request(`/api/admin/certifications/${id}`, { method: "DELETE" }),
  uploadCertFile: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return request("/api/admin/certifications/upload-file", { method: "POST", body: fd });
  },

  uploadResume: (file) => {
    const fd = new FormData();
    fd.append("file", file);
    return request("/api/admin/resume/upload", { method: "POST", body: fd });
  },

  listMessages: () => request("/api/admin/messages"),
  toggleMessageRead: (id) =>
    request(`/api/admin/messages/${id}`, { method: "PATCH" }),
  deleteMessage: (id) =>
    request(`/api/admin/messages/${id}`, { method: "DELETE" }),
};
