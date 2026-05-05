const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Workspace = require('../models/Workspace');

// Get all workspaces for logged in user
router.get('/', auth, async (req, res) => {
  try {
    const workspaces = await Workspace.find({
      $or: [{ owner: req.user.id }, { members: req.user.id }]
    }).populate('owner', 'name email');
    res.json(workspaces);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create workspace
router.post('/', auth, async (req, res) => {
  try {
    const workspace = await Workspace.create({
      name: req.body.name,
      owner: req.user.id,
      members: [req.user.id]
    });
    res.json(workspace);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete workspace
router.delete('/:id', auth, async (req, res) => {
  try {
    await Workspace.findByIdAndDelete(req.params.id);
    res.json({ message: 'Workspace deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;