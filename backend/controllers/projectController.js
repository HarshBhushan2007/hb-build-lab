'use strict';

const { z } = require('zod');
const mongoose = require('mongoose');
const Project = require('../models/Project');
const store = require('../utils/store');
const { isMongoEnabled } = require('../config/db');
const { slugify } = require('../utils/slug');
const { ok, fail } = require('../utils/response');
const { toPlain, toPlainList } = require('../utils/serialize');

const CATEGORIES = ['frontend', 'backend', 'fullstack', 'other'];

const httpUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((value) => value === '' || /^https?:\/\/[^\s]+$/i.test(value), {
    message: 'Must be an empty string or a valid http(s) URL.',
  });

const screenshotUrl = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine(
    (value) => /^https?:\/\/[^\s]+$/i.test(value) || /^\/[^\s]*$/.test(value),
    { message: 'Screenshot must be an http(s) URL or an absolute path.' }
  );

const stringList = (maxItems, maxLength) =>
  z.array(z.string().trim().min(1).max(maxLength)).max(maxItems);

const projectShape = {
  title: z.string().trim().min(1).max(160),
  slug: z.string().trim().max(160),
  category: z.enum(CATEGORIES),
  description: z.string().trim().max(20000),
  shortDescription: z.string().trim().max(300),
  stack: stringList(60, 80),
  features: stringList(60, 300),
  repoUrl: httpUrl,
  liveUrl: httpUrl,
  screenshots: z.array(screenshotUrl).max(30),
  architecture: z.string().trim().max(20000),
  problem: z.string().trim().max(20000),
  whyBuilt: z.string().trim().max(20000),
  frontendImplementation: z.string().trim().max(20000),
  backendImplementation: z.string().trim().max(20000),
  databaseDesign: z.string().trim().max(20000),
  challenges: stringList(40, 1000),
  solutions: stringList(40, 1000),
  learnings: stringList(40, 1000),
  featured: z.boolean(),
  order: z.number().int().min(0).max(9999),
};

const createProjectSchema = z
  .object({
    title: projectShape.title,
    slug: projectShape.slug.optional(),
    category: projectShape.category.default('other'),
    description: projectShape.description.default(''),
    shortDescription: projectShape.shortDescription.default(''),
    stack: projectShape.stack.default([]),
    features: projectShape.features.default([]),
    repoUrl: projectShape.repoUrl.default(''),
    liveUrl: projectShape.liveUrl.default(''),
    screenshots: projectShape.screenshots.default([]),
    architecture: projectShape.architecture.default(''),
    problem: projectShape.problem.default(''),
    whyBuilt: projectShape.whyBuilt.default(''),
    frontendImplementation: projectShape.frontendImplementation.default(''),
    backendImplementation: projectShape.backendImplementation.default(''),
    databaseDesign: projectShape.databaseDesign.default(''),
    challenges: projectShape.challenges.default([]),
    solutions: projectShape.solutions.default([]),
    learnings: projectShape.learnings.default([]),
    featured: projectShape.featured.default(false),
    order: projectShape.order.default(0),
  })
  .strict();

const updateProjectSchema = z
  .object(projectShape)
  .partial()
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field is required.',
  });

const listProjectsQuerySchema = z.object({
  category: z.enum(CATEGORIES).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
  q: z.string().trim().max(120).optional(),
});

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function findProject(idOrSlug) {
  if (isMongoEnabled()) {
    let project = null;
    if (mongoose.isValidObjectId(idOrSlug)) {
      project = await Project.findById(idOrSlug);
    }
    if (!project) {
      project = await Project.findOne({ slug: String(idOrSlug).trim().toLowerCase() });
    }
    return project;
  }

  return store.getProjectByIdOrSlug(idOrSlug);
}

async function listProjects(req, res, next) {
  try {
    const { category, featured, q } = req.validatedQuery || {};

    if (isMongoEnabled()) {
      const filter = {};
      if (category) filter.category = category;
      if (featured !== undefined) filter.featured = featured;
      if (q) {
        const pattern = new RegExp(escapeRegex(q), 'i');
        filter.$or = [{ title: pattern }, { shortDescription: pattern }, { description: pattern }];
      }

      const docs = await Project.find(filter).sort({ order: 1, createdAt: -1 });
      const data = toPlainList(docs);
      return res.json(ok(data, { total: data.length }));
    }

    const data = await store.listProjects({ category, featured, q });
    return res.json(ok(data, { total: data.length }));
  } catch (error) {
    return next(error);
  }
}

async function getProjectBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || '').trim().toLowerCase();
    const project = isMongoEnabled()
      ? await Project.findOne({ slug })
      : await store.getProjectBySlug(slug);

    if (!project) {
      return res.status(404).json(fail('PROJECT_NOT_FOUND', 'Project not found.'));
    }

    return res.json(ok(toPlain(project)));
  } catch (error) {
    return next(error);
  }
}

async function createProject(req, res, next) {
  try {
    const payload = { ...req.body };
    payload.slug = slugify(payload.slug || payload.title);

    if (isMongoEnabled()) {
      const exists = await Project.exists({ slug: payload.slug });
      if (exists) {
        return res
          .status(409)
          .json(fail('DUPLICATE_SLUG', 'A project with this slug already exists.'));
      }

      const project = await Project.create(payload);
      return res.status(201).json(ok(toPlain(project)));
    }

    const project = await store.createProject(payload);
    return res.status(201).json(ok(project));
  } catch (error) {
    return next(error);
  }
}

async function updateProject(req, res, next) {
  try {
    const existing = await findProject(req.params.id);
    if (!existing) {
      return res.status(404).json(fail('PROJECT_NOT_FOUND', 'Project not found.'));
    }

    const payload = { ...req.body };
    if (payload.slug !== undefined) {
      payload.slug = slugify(payload.slug || payload.title || existing.title);
    }

    if (isMongoEnabled()) {
      if (payload.slug) {
        const conflict = await Project.exists({
          slug: payload.slug,
          _id: { $ne: existing._id },
        });
        if (conflict) {
          return res
            .status(409)
            .json(fail('DUPLICATE_SLUG', 'A project with this slug already exists.'));
        }
      }

      const project = await Project.findByIdAndUpdate(
        existing._id,
        { $set: payload },
        { new: true, runValidators: true }
      );
      return res.json(ok(toPlain(project)));
    }

    const project = await store.updateProject(existing.id, payload);
    return res.json(ok(project));
  } catch (error) {
    return next(error);
  }
}

async function deleteProject(req, res, next) {
  try {
    const existing = await findProject(req.params.id);
    if (!existing) {
      return res.status(404).json(fail('PROJECT_NOT_FOUND', 'Project not found.'));
    }

    if (isMongoEnabled()) {
      await Project.deleteOne({ _id: existing._id });
    } else {
      await store.deleteProject(existing.id);
    }

    const plain = toPlain(existing);
    return res.json(ok({ id: plain.id, slug: plain.slug, deleted: true }));
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  listProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  createProjectSchema,
  updateProjectSchema,
  listProjectsQuerySchema,
};
