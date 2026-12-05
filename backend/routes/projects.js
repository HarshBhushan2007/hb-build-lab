'use strict';

const express = require('express');
const {
  listProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  createProjectSchema,
  updateProjectSchema,
  listProjectsQuerySchema,
} = require('../controllers/projectController');
const { requireAdmin } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

const router = express.Router();

router.get('/', validate(listProjectsQuerySchema, 'query'), listProjects);
router.get('/:slug', getProjectBySlug);

router.post('/', requireAdmin, validate(createProjectSchema), createProject);
router.put('/:id', requireAdmin, validate(updateProjectSchema), updateProject);
router.delete('/:id', requireAdmin, deleteProject);

module.exports = router;
