const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Restaurant = require('../models/Restaurant');

// Create new order
const createOrder = (req, res) => {
  try {
    const { 
      deliveryAddress, 
      deliveryInstructions, 
      paymentMethod 
    } = req.body;
    
    // Get user's cart
    const cart = Cart.getCart(req.user.id);
    
    if (!cart.items || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }
    
    // Check if all items are from same restaurant
    const restaurantIds = [...new Set(cart.items.map(item => item.restaurantId))];
    if (restaurantIds.length > 1) {
      return res.status(400).json({
        success: false,
        message: 'All items must be from the same restaurant'
      });
    }
    
    const restaurantId = restaurantIds[0];
    const restaurant = Restaurant.findById(restaurantId);
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }
    
    // Calculate totals
    const subtotal = Cart.calculateTotal(cart);
    const deliveryFee = 2.99;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax;
    
    // Create order
    const orderData = {
      userId: req.user.id,
      restaurantId,
      restaurantName: restaurant.name,
      items: cart.items.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      subtotal: parseFloat(subtotal.toFixed(2)),
      deliveryFee: parseFloat(deliveryFee.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      deliveryAddress: deliveryAddress || req.user.address,
      deliveryInstructions: deliveryInstructions || '',
      paymentMethod,
      status: 'pending',
      orderDate: new Date()
    };
    
    const order = Order.create(orderData);
    
    // Clear cart after order
    Cart.clearCart(req.user.id);
    
    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating order',
      error: error.message
    });
  }
};

// Get user's orders
const getUserOrders = (req, res) => {
  try {
    const orders = Order.findByUserId(req.user.id);
    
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

// Get order by ID
const getOrderById = (req, res) => {
  try {
    const { id } = req.params;
    const order = Order.findById(parseInt(id));
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    // Check if user owns the order or is admin
    if (order.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching order',
      error: error.message
    });
  }
};

// Track order status
const trackOrder = (req, res) => {
  try {
    const { id } = req.params;
    const order = Order.findById(parseInt(id));
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }
    
    // Check if user owns the order
    if (order.userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to track this order'
      });
    }
    
    // Simulate order progress
    const statusProgress = {
      pending: 25,
      preparing: 50,
      'on the way': 75,
      delivered: 100
    };
    
    const estimatedDeliveryTime = 45; // minutes
    const timeSinceOrder = (new Date() - new Date(order.orderDate)) / (1000 * 60); // minutes
    
    const trackingInfo = {
      orderId: order.id,
      status: order.status,
      progress: statusProgress[order.status] || 0,
      estimatedDelivery: estimatedDeliveryTime,
      timeElapsed: Math.min(timeSinceOrder, estimatedDeliveryTime),
      currentLocation: 'Restaurant',
      nextUpdate: '10 minutes',
      driver: order.status === 'on the way' ? 'John D. (555-1234)' : null
    };
    
    res.json({
      success: true,
      data: trackingInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error tracking order',
      error: error.message
    });
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  trackOrder
};