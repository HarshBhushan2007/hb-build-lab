'use strict';

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 120,
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'fullstack', 'other'],
      default: 'other',
    },
    description: { type: String, trim: true, default: '', maxlength: 20000 },
    shortDescription: { type: String, trim: true, default: '', maxlength: 300 },
    stack: {
      type: [{ type: String, trim: true, maxlength: 80 }],
      default: [],
    },
    features: {
      type: [{ type: String, trim: true, maxlength: 300 }],
      default: [],
    },
    repoUrl: { type: String, trim: true, default: '', maxlength: 2048 },
    liveUrl: { type: String, trim: true, default: '', maxlength: 2048 },
    screenshots: {
      type: [{ type: String, trim: true, maxlength: 2048 }],
      default: [],
    },
    architecture: { type: String, trim: true, default: '', maxlength: 20000 },
    problem: { type: String, trim: true, default: '', maxlength: 20000 },
    whyBuilt: { type: String, trim: true, default: '', maxlength: 20000 },
    frontendImplementation: { type: String, trim: true, default: '', maxlength: 20000 },
    backendImplementation: { type: String, trim: true, default: '', maxlength: 20000 },
    databaseDesign: { type: String, trim: true, default: '', maxlength: 20000 },
    challenges: {
      type: [{ type: String, trim: true, maxlength: 1000 }],
      default: [],
    },
    solutions: {
      type: [{ type: String, trim: true, maxlength: 1000 }],
      default: [],
    },
    learnings: {
      type: [{ type: String, trim: true, maxlength: 1000 }],
      default: [],
    },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0, min: 0, max: 9999 },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      },
    },
  }
);

projectSchema.index({ category: 1, featured: 1, order: 1 });
projectSchema.index({ order: 1, createdAt: -1 });
projectSchema.index({ createdAt: -1 });

module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
