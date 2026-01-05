const Cart = require('../models/Cart');
const MenuItem = require('../models/MenuItem');

// Get user's cart
const getCart = (req, res) => {
  try {
    const cart = Cart.getCart(req.user.id);
    
    // Calculate totals
    const subtotal = Cart.calculateTotal(cart);
    const deliveryFee = 2.99;
    const tax = subtotal * 0.08;
    const total = subtotal + deliveryFee + tax;
    
    res.json({
      success: true,
      data: {
        ...cart,
        summary: {
          subtotal: parseFloat(subtotal.toFixed(2)),
          deliveryFee: parseFloat(deliveryFee.toFixed(2)),
          tax: parseFloat(tax.toFixed(2)),
          total: parseFloat(total.toFixed(2))
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching cart',
      error: error.message
    });
  }
};

// Add item to cart
const addToCart = (req, res) => {
  try {
    const { itemId, quantity = 1 } = req.body;
    
    // Get menu item details
    const menuItem = MenuItem.findById(parseInt(itemId));
    
    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found'
      });
    }
    
    // Prepare item data for cart
    const cartItem = {
      id: menuItem.id,
      name: menuItem.name,
      description: menuItem.description,
      price: menuItem.price,
      image: menuItem.image,
      restaurantId: menuItem.restaurantId
    };
    
    // Add to cart
    const cart = Cart.addItem(req.user.id, {
      ...cartItem,
      quantity: parseInt(quantity)
    });
    
    // Calculate totals
    const subtotal = Cart.calculateTotal(cart);
    
    res.json({
      success: true,
      message: 'Item added to cart',
      data: {
        cart,
        summary: {
          subtotal: parseFloat(subtotal.toFixed(2)),
          itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding item to cart',
      error: error.message
    });
  }
};

// Update item quantity in cart
const updateCartItem = (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    
    if (!quantity || quantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity is required and must be positive'
      });
    }
    
    const cart = Cart.updateItemQuantity(req.user.id, parseInt(itemId), parseInt(quantity));
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    // Calculate totals
    const subtotal = Cart.calculateTotal(cart);
    
    res.json({
      success: true,
      message: 'Cart updated',
      data: {
        cart,
        summary: {
          subtotal: parseFloat(subtotal.toFixed(2)),
          itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating cart',
      error: error.message
    });
  }
};

// Remove item from cart
const removeFromCart = (req, res) => {
  try {
    const { itemId } = req.params;
    
    const cart = Cart.removeItem(req.user.id, parseInt(itemId));
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    // Calculate totals
    const subtotal = Cart.calculateTotal(cart);
    
    res.json({
      success: true,
      message: 'Item removed from cart',
      data: {
        cart,
        summary: {
          subtotal: parseFloat(subtotal.toFixed(2)),
          itemCount: cart.items.reduce((sum, item) => sum + item.quantity, 0)
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error removing item from cart',
      error: error.message
    });
  }
};

// Clear cart
const clearCart = (req, res) => {
  try {
    const cart = Cart.clearCart(req.user.id);
    
    res.json({
      success: true,
      message: 'Cart cleared',
      data: cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error clearing cart',
      error: error.message
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};