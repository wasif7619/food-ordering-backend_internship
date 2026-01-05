const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');

// Get all menu items for a restaurant
const getMenuByRestaurant = (req, res) => {
  try {
    const { restaurantId } = req.params;
    const menuItems = MenuItem.findByRestaurant(parseInt(restaurantId));
    
    // Get restaurant info
    const restaurant = Restaurant.findById(parseInt(restaurantId));
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      data: {
        restaurant,
        menuItems,
        categories: MenuItem.getCategories()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching menu items',
      error: error.message
    });
  }
};

// Get menu item by ID
const getMenuItemById = (req, res) => {
  try {
    const { id } = req.params;
    const menuItem = MenuItem.findById(parseInt(id));
    
    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    
    res.json({
      success: true,
      data: menuItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching menu item',
      error: error.message
    });
  }
};

// Search menu items
const searchMenuItems = (req, res) => {
  try {
    const { query, category } = req.query;
    
    let menuItems;
    
    if (category && category !== 'All') {
      menuItems = MenuItem.findByCategory(category);
    } else {
      menuItems = MenuItem.findAll();
    }
    
    if (query) {
      menuItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    res.json({
      success: true,
      count: menuItems.length,
      data: menuItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching menu items',
      error: error.message
    });
  }
};

// Get all categories
const getCategories = (req, res) => {
  try {
    const categories = MenuItem.getCategories();
    
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
};

module.exports = {
  getMenuByRestaurant,
  getMenuItemById,
  searchMenuItems,
  getCategories
};