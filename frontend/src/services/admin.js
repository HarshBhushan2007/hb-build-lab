import { api, unwrap } from "./api";

export async function adminMe() {
  return unwrap(await api.get("/api/auth/me"));
}

export async function adminLogin(email, password) {
  return unwrap(await api.post("/api/auth/login", { email, password }));
}

export async function adminLogout() {
  await api.post("/api/auth/logout");
}

export async function listMessages() {
  return unwrap(await api.get("/api/contact/messages"));
}

export async function updateMessage(id, status) {
  return unwrap(await api.patch(`/api/contact/messages/${encodeURIComponent(id)}`, { status }));
}

export async function deleteMessage(id) {
  await api.delete(`/api/contact/messages/${encodeURIComponent(id)}`);
}

export async function listAdminProjects() {
  return unwrap(await api.get("/api/projects"));
}

export async function createProject(payload) {
  return unwrap(await api.post("/api/projects", payload));
}

export async function updateProject(id, payload) {
  return unwrap(await api.put(`/api/projects/${encodeURIComponent(id)}`, payload));
}

export async function deleteProject(id) {
  await api.delete(`/api/projects/${encodeURIComponent(id)}`);
}

export async function getDevLog() {
  return unwrap(await api.get("/api/devlog"));
}

export async function saveDevLog(payload) {
  return unwrap(await api.put("/api/devlog", payload));
}
