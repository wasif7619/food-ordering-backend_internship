const Restaurant = require('../models/Restaurant');

// Get all restaurants
const getAllRestaurants = (req, res) => {
  try {
    const restaurants = Restaurant.findAll();
    
    res.json({
      success: true,
      count: restaurants.length,
      data: restaurants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurants',
      error: error.message
    });
  }
};

// Get featured restaurants
const getFeaturedRestaurants = (req, res) => {
  try {
    const restaurants = Restaurant.findFeatured();
    
    res.json({
      success: true,
      count: restaurants.length,
      data: restaurants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching featured restaurants',
      error: error.message
    });
  }
};

// Get restaurant by ID
const getRestaurantById = (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = Restaurant.findById(parseInt(id));
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      data: restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching restaurant',
      error: error.message
    });
  }
};

// Search restaurants
const searchRestaurants = (req, res) => {
  try {
    const { query, cuisine } = req.query;
    
    let restaurants;
    
    if (cuisine && cuisine !== 'All') {
      restaurants = Restaurant.findByCuisine(cuisine);
    } else {
      restaurants = Restaurant.findAll();
    }
    
    if (query) {
      restaurants = restaurants.filter(r =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    res.json({
      success: true,
      count: restaurants.length,
      data: restaurants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching restaurants',
      error: error.message
    });
  }
};

// Get restaurant categories/cuisines
const getCuisines = (req, res) => {
  try {
    const restaurants = Restaurant.findAll();
    const cuisines = [...new Set(restaurants.map(r => r.cuisine))];
    
    res.json({
      success: true,
      data: ['All', ...cuisines]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching cuisines',
      error: error.message
    });
  }
};

module.exports = {
  getAllRestaurants,
  getFeaturedRestaurants,
  getRestaurantById,
  searchRestaurants,
  getCuisines
};