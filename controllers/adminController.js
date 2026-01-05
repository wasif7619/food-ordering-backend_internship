const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

// Dashboard statistics
const getDashboardStats = (req, res) => {
  try {
    const orderStats = Order.getStats();
    
    // User stats
    const users = User.getAll();
    const totalUsers = users.length;
    const newUsers = users.filter(u => {
      const daysSinceCreation = (new Date() - new Date(u.createdAt)) / (1000 * 60 * 60 * 24);
      return daysSinceCreation <= 30;
    }).length;
    
    // Restaurant stats
    const restaurants = Restaurant.findAll();
    const totalRestaurants = restaurants.length;
    const activeRestaurants = restaurants.filter(r => r.isOpen).length;
    
    // Menu item stats
    const menuItems = MenuItem.findAll();
    const totalMenuItems = menuItems.length;
    const bestsellers = menuItems.filter(m => m.bestseller).length;
    
    // Recent orders
    const allOrders = Order.findAll();
    const recentOrders = allOrders
      .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
      .slice(0, 10);
    
    res.json({
      success: true,
      data: {
        orderStats,
        userStats: {
          totalUsers,
          newUsers
        },
        restaurantStats: {
          totalRestaurants,
          activeRestaurants
        },
        menuStats: {
          totalMenuItems,
          bestsellers
        },
        recentOrders
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats',
      error: error.message
    });
  }
};

// Manage restaurants
const getRestaurants = (req, res) => {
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

const createRestaurant = (req, res) => {
  try {
    const restaurant = Restaurant.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Restaurant created successfully',
      data: restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating restaurant',
      error: error.message
    });
  }
};

const updateRestaurant = (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = Restaurant.update(parseInt(id), req.body);
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Restaurant updated successfully',
      data: restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating restaurant',
      error: error.message
    });
  }
};

const deleteRestaurant = (req, res) => {
  try {
    const { id } = req.params;
    const success = Restaurant.delete(parseInt(id));
    
    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Restaurant deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting restaurant',
      error: error.message
    });
  }
};

// Manage menu items
const getMenuItems = (req, res) => {
  try {
    const menuItems = MenuItem.findAll();
    
    res.json({
      success: true,
      count: menuItems.length,
      data: menuItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching menu items',
      error: error.message
    });
  }
};

const createMenuItem = (req, res) => {
  try {
    const menuItem = MenuItem.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      data: menuItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating menu item',
      error: error.message
    });
  }
};

const updateMenuItem = (req, res) => {
  try {
    const { id } = req.params;
    const menuItem = MenuItem.update(parseInt(id), req.body);
    
    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Menu item updated successfully',
      data: menuItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating menu item',
      error: error.message
    });
  }
};

const deleteMenuItem = (req, res) => {
  try {
    const { id } = req.params;
    const success = MenuItem.delete(parseInt(id));
    
    if (!success) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Menu item deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting menu item',
      error: error.message
    });
  }
};

// Manage orders
const getAllOrders = (req, res) => {
  try {
    const orders = Order.findAll();
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching orders',
      error: error.message
    });
  }
};

const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['pending', 'preparing', 'on the way', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }
    
    const order = Order.updateStatus(parseInt(id), status);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Order status updated',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating order status',
      error: error.message
    });
  }
};

// Manage users
const getUsers = (req, res) => {
  try {
    const users = User.getAll();
    const usersWithoutPasswords = users.map(user => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
    
    res.json({
      success: true,
      count: usersWithoutPasswords.length,
      data: usersWithoutPasswords
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  
  // Restaurant management
  getRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  
  // Menu item management
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  
  // Order management
  getAllOrders,
  updateOrderStatus,
  
  // User management
  getUsers
};