const express = require('express');
const router = express.Router();
const Documentation = require('../models/Documentation');

// GET all documentation status
router.get('/', async (req, res) => {
  try {
    const list = await Documentation.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create documentation record
router.post('/', async (req, res) => {
  try {
    const doc = new Documentation(req.body);
    const saved = await doc.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update documentation status
router.put('/:id', async (req, res) => {
  try {
    const updated = await Documentation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE documentation entry
router.delete('/:id', async (req, res) => {
  try {
    await Documentation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
