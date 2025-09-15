const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true }
});

const menuItemSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  imageUrl: { type: String, required: true },
  category: { type: String, required: true }, // e.g., 'starters', 'coldDrinks'
  prices: [priceSchema]
});

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

module.exports = MenuItem;

