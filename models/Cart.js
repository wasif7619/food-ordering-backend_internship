// In-memory cart storage
const userCarts = {};

class Cart {
  static getCart(userId) {
    if (!userCarts[userId]) {
      userCarts[userId] = {
        userId,
        items: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }
    return { ...userCarts[userId] };
  }

  static addItem(userId, itemData) {
    if (!userCarts[userId]) {
      userCarts[userId] = {
        userId,
        items: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }

    const cart = userCarts[userId];
    const existingItemIndex = cart.items.findIndex(item => item.id === itemData.id);

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += itemData.quantity || 1;
    } else {
      cart.items.push({
        ...itemData,
        quantity: itemData.quantity || 1
      });
    }

    cart.updatedAt = new Date();
    return { ...cart };
  }

  static updateItemQuantity(userId, itemId, quantity) {
    if (!userCarts[userId]) return null;

    const cart = userCarts[userId];
    const itemIndex = cart.items.findIndex(item => item.id === itemId);

    if (itemIndex === -1) return null;

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    cart.updatedAt = new Date();
    return { ...cart };
  }

  static removeItem(userId, itemId) {
    if (!userCarts[userId]) return null;

    const cart = userCarts[userId];
    const itemIndex = cart.items.findIndex(item => item.id === itemId);

    if (itemIndex === -1) return null;

    cart.items.splice(itemIndex, 1);
    cart.updatedAt = new Date();
    return { ...cart };
  }

  static clearCart(userId) {
    if (!userCarts[userId]) return null;

    userCarts[userId].items = [];
    userCarts[userId].updatedAt = new Date();
    return { ...userCarts[userId] };
  }

  static calculateTotal(cart) {
    return cart.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }
}

module.exports = Cart;