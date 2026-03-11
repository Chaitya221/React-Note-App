const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Note = require('./Note');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/notesapp')
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch((err) => console.log('❌ Error:', err));

// GET all notes
app.get('/notes', async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// POST - add new note
app.post('/notes', async (req, res) => {
  const newNote = new Note({
    title: req.body.title,
    note: req.body.note,
    category: req.body.category  // ← make sure this is here
  });
  await newNote.save();
  res.json(newNote);
});

// PUT - edit a note
app.put('/notes/:id', async (req, res) => {
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    { 
      title: req.body.title, 
      note: req.body.note, 
      category: req.body.category  // ← make sure this is here
    },
    { new: true }
  );
  res.json(updated);
});

// DELETE - delete a note
app.delete('/notes/:id', async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: '🗑️ Note Deleted!' });
});

app.listen(5000, () => console.log('🚀 Server running on port 5000'));