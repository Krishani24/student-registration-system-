const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET /api/students - list all
router.get('/', async (req, res) => {
  try {
    const students = Student.find().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/students - create
router.post('/', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const student = new Student(name, email, age);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    if (err.message === 'Email already exists') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(400).json({ error: err.message });
  }
});

// GET /api/students/:id - get one
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const numId = parseInt(id);
  if (isNaN(numId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const student = Student.findById(numId);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/students/:id - update
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const numId = parseInt(id);
  if (isNaN(numId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const { name, email, age } = req.body;
    const student = Student.findByIdAndUpdate(numId, { name, email, age });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    if (err.message === 'Email already exists') return res.status(400).json({ error: 'Email already exists' });
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/students/:id - delete
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const numId = parseInt(id);
  if (isNaN(numId)) return res.status(400).json({ error: 'Invalid id' });
  try {
    const student = Student.findByIdAndDelete(numId);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
