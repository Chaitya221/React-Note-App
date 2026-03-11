const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  note: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: 'General'   // ← Default category
  }
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);