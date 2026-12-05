'use strict';

const crypto = require('crypto');
const { slugify } = require('./slug');

/**
 * In-memory fallback repository. It intentionally starts empty — no sample
 * portfolio content, messages, or dev log entries are seeded. Data lives only
 * for the lifetime of the process.
 */

const state = {
  projects: [],
  messages: [],
  devLog: null,
};

const PROJECT_DEFAULTS = Object.freeze({
  category: 'other',
  description: '',
  shortDescription: '',
  stack: [],
  features: [],
  repoUrl: '',
  liveUrl: '',
  screenshots: [],
  architecture: '',
  problem: '',
  whyBuilt: '',
  frontendImplementation: '',
  backendImplementation: '',
  databaseDesign: '',
  challenges: [],
  solutions: [],
  learnings: [],
  featured: false,
  order: 0,
});

function clone(value) {
  if (value === null || value === undefined) return value;
  return JSON.parse(JSON.stringify(value));
}

function now() {
  return new Date().toISOString();
}

function duplicateSlugError() {
  const error = new Error('A project with this slug already exists.');
  error.status = 409;
  error.code = 'DUPLICATE_SLUG';
  return error;
}

function findProjectIndex(idOrSlug) {
  return state.projects.findIndex(
    (project) => project.id === idOrSlug || project.slug === idOrSlug
  );
}

async function listProjects({ category, featured, q } = {}) {
  let items = state.projects.slice();

  if (category) items = items.filter((project) => project.category === category);
  if (featured !== undefined) {
    items = items.filter((project) => project.featured === featured);
  }
  if (q) {
    const needle = q.toLowerCase();
    items = items.filter((project) =>
      [project.title, project.shortDescription, project.description].some((value) =>
        String(value || '').toLowerCase().includes(needle)
      )
    );
  }

  items.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return clone(items);
}

async function getProjectBySlug(slug) {
  const project = state.projects.find((item) => item.slug === slug);
  return project ? clone(project) : null;
}

async function getProjectById(id) {
  const project = state.projects.find((item) => item.id === id);
  return project ? clone(project) : null;
}

async function getProjectByIdOrSlug(idOrSlug) {
  const index = findProjectIndex(idOrSlug);
  return index >= 0 ? clone(state.projects[index]) : null;
}

async function createProject(input) {
  const timestamp = now();
  const slug = slugify(input.slug || input.title || 'project');

  if (state.projects.some((project) => project.slug === slug)) {
    throw duplicateSlugError();
  }

  const project = {
    id: crypto.randomUUID(),
    ...clone(PROJECT_DEFAULTS),
    ...clone(input),
    slug,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  state.projects.push(project);
  return clone(project);
}

async function updateProject(idOrSlug, changes) {
  const index = findProjectIndex(idOrSlug);
  if (index < 0) return null;

  const current = state.projects[index];
  const next = { ...current, ...clone(changes) };

  if (Object.prototype.hasOwnProperty.call(changes, 'slug')) {
    next.slug = slugify(changes.slug || changes.title || current.title);
  }

  const conflict = state.projects.some(
    (project) => project.id !== current.id && project.slug === next.slug
  );
  if (conflict) throw duplicateSlugError();

  next.id = current.id;
  next.createdAt = current.createdAt;
  next.updatedAt = now();

  state.projects[index] = next;
  return clone(next);
}

async function deleteProject(idOrSlug) {
  const index = findProjectIndex(idOrSlug);
  if (index < 0) return null;

  const [removed] = state.projects.splice(index, 1);
  return clone(removed);
}

async function listMessages({ status, limit = 100 } = {}) {
  let items = state.messages.slice();
  if (status) items = items.filter((message) => message.status === status);

  items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return clone(items.slice(0, limit));
}

async function countMessages({ status } = {}) {
  if (!status) return state.messages.length;
  return state.messages.filter((message) => message.status === status).length;
}

async function createMessage(input) {
  const message = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    status: 'unread',
    createdAt: now(),
  };

  state.messages.push(message);
  return clone(message);
}

async function updateMessage(id, changes) {
  const index = state.messages.findIndex((message) => message.id === id);
  if (index < 0) return null;

  state.messages[index] = { ...state.messages[index], ...clone(changes) };
  return clone(state.messages[index]);
}

async function deleteMessage(id) {
  const index = state.messages.findIndex((message) => message.id === id);
  if (index < 0) return null;

  const [removed] = state.messages.splice(index, 1);
  return clone(removed);
}

function emptyDevLog() {
  return { intro: '', sections: [], entries: [], updatedAt: null };
}

async function getDevLog() {
  if (!state.devLog) return emptyDevLog();
  return clone(state.devLog);
}

async function setDevLog(content) {
  state.devLog = {
    intro: content.intro || '',
    sections: Array.isArray(content.sections) ? content.sections : [],
    entries: Array.isArray(content.entries) ? content.entries : [],
    updatedAt: now(),
  };
  return clone(state.devLog);
}

module.exports = {
  listProjects,
  getProjectBySlug,
  getProjectById,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
  listMessages,
  countMessages,
  createMessage,
  updateMessage,
  deleteMessage,
  getDevLog,
  setDevLog,
};
