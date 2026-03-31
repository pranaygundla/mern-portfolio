const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  level: {
    type: Number,
    min: 1,
    max: 100,
    required: true
  },
  category: {
    type: String,
    enum: ['frontend', 'backend', 'database', 'tools'],
    required: true
  },
  icon: String
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);