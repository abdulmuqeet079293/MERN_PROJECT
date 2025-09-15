const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/menuItemModel');

// IMPORTANT: This script now needs its own copy of the menu data.
// For simplicity, let's create a `data` folder inside `server` for it.
const menuData = require('./data/menuData'); 

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    // Clear any data that might already be in the collection
    await MenuItem.deleteMany();

    const formattedItems = [];
    // This loop converts your data structure into the one required by the database model
    Object.keys(menuData).forEach(foodType => {
        Object.keys(menuData[foodType]).forEach(category => {
            menuData[foodType][category].forEach(item => {
                const newItem = {
                    id: item.id,
                    name: item.name,
                    imageUrl: item.imageUrl,
                    category: category, // Adds the category field e.g., 'starters'
                    prices: item.prices
                };
                formattedItems.push(newItem);
            });
        });
    });

    await MenuItem.insertMany(formattedItems);
    console.log('Data Imported Successfully!');
    process.exit();
  } catch (err) {
    console.error(`Error: ${err}`);
    process.exit(1);
  }
};

// Connect to the DB and then run the import function
connectDB().then(() => {
  importData();
});

