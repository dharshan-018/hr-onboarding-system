const express = require('express');
const router  = express.Router();
const Onboarding = require('../models/Onboarding');

// GET all
router.get('/', async (req, res) => {
  try {
    const list = await Onboarding.find({ 'sys.deleted': false }).sort({ 'sys.created_at': -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create
router.post('/', async (req, res) => {
  try {
    const entry = new Onboarding({
      location: req.body.location,
      personId: req.body.personId,
      emailId:  req.body.emailId,
      status:   req.body.status || 'Initiated',
      sys: {
        created_by: req.body.emailId, 
        created_at: new Date(),
        updated_at: new Date(),
        updated_by: '',
        deleted:    false
      }
    });
    const saved = await entry.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update
router.put('/:id', async (req, res) => {
  try {
    const updated = await Onboarding.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        'sys.updated_at': new Date(),
        'sys.updated_by': req.body.emailId || ''   
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Onboarding.findByIdAndUpdate(req.params.id, {
      'sys.deleted':    true,
      'sys.updated_at': new Date()
    });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;