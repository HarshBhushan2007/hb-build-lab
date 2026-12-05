'use strict';

const mongoose = require('mongoose');

const devLogSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main', trim: true },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: () => ({ intro: '', sections: [], entries: [] }),
    },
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

module.exports = mongoose.models.DevLog || mongoose.model('DevLog', devLogSchema);
