const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Public routes
router.get('/restaurant/:restaurantId', menuController.getMenuByRestaurant);
router.get('/search', menuController.searchMenuItems);
router.get('/categories', menuController.getCategories);
router.get('/item/:id', menuController.getMenuItemById);

module.exports = router;