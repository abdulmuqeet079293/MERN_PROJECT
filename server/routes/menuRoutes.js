const express = require('express');
const router = express.Router();
const MenuItem = require('../models/menuItemModel');

// @route   GET /api/menu
// @desc    Get all menu items from the database
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Use the MenuItem model to find all documents in the collection
    const menuItems = await MenuItem.find({});
    // Send the found menu items back as a JSON response
    res.json(menuItems);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;

