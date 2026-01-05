const orders = [
  {
    id: 1,
    userId: 1,
    restaurantId: 1,
    restaurantName: "Pizza Palace",
    items: [
      { id: 1, name: "Margherita Pizza", quantity: 1, price: 12.99 },
      { id: 7, name: "Garlic Bread", quantity: 2, price: 4.99 }
    ],
    subtotal: 22.97,
    deliveryFee: 2.99,
    tax: 1.84,
    total: 27.80,
    deliveryAddress: "123 Main St, City, State",
    deliveryInstructions: "Call before delivery",
    paymentMethod: "credit_card",
    status: "delivered",
    orderDate: new Date('2024-01-15'),
    deliveryDate: new Date('2024-01-15T14:30:00'),
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 2,
    userId: 1,
    restaurantId: 2,
    restaurantName: "Burger Barn",
    items: [
      { id: 3, name: "Classic Burger", quantity: 1, price: 9.99 },
      { id: 8, name: "French Fries", quantity: 1, price: 3.99 }
    ],
    subtotal: 13.98,
    deliveryFee: 2.99,
    tax: 1.36,
    total: 18.33,
    deliveryAddress: "123 Main St, City, State",
    deliveryInstructions: "",
    paymentMethod: "cash",
    status: "preparing",
    orderDate: new Date('2024-01-16'),
    deliveryDate: null,
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16')
  },
  {
    id: 3,
    userId: 2,
    restaurantId: 3,
    restaurantName: "Sushi Express",
    items: [
      { id: 5, name: "Salmon Sushi Set", quantity: 1, price: 18.99 },
      { id: 6, name: "California Roll", quantity: 2, price: 12.99 }
    ],
    subtotal: 44.97,
    deliveryFee: 2.99,
    tax: 3.84,
    total: 51.80,
    deliveryAddress: "456 Admin Ave, City, State",
    deliveryInstructions: "Leave at door",
    paymentMethod: "paypal",
    status: "pending",
    orderDate: new Date('2024-01-17'),
    deliveryDate: null,
    createdAt: new Date('2024-01-17'),
    updatedAt: new Date('2024-01-17')
  }
];

class Order {
  static findAll() {
    return orders.map(order => ({ ...order }));
  }

  static findById(id) {
    const order = orders.find(o => o.id === id);
    return order ? { ...order } : null;
  }

  static findByUserId(userId) {
    return orders
      .filter(o => o.userId === userId)
      .map(o => ({ ...o }));
  }

  static findByRestaurantId(restaurantId) {
    return orders
      .filter(o => o.restaurantId === restaurantId)
      .map(o => ({ ...o }));
  }

  static findByStatus(status) {
    return orders
      .filter(o => o.status === status)
      .map(o => ({ ...o }));
  }

  static create(data) {
    const newOrder = {
      id: orders.length + 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    orders.push(newOrder);
    return { ...newOrder };
  }

  static update(id, data) {
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return null;
    
    orders[index] = {
      ...orders[index],
      ...data,
      updatedAt: new Date()
    };
    
    return { ...orders[index] };
  }

  static updateStatus(id, status) {
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return null;
    
    orders[index].status = status;
    orders[index].updatedAt = new Date();
    
    if (status === 'delivered' && !orders[index].deliveryDate) {
      orders[index].deliveryDate = new Date();
    }
    
    return { ...orders[index] };
  }

  static delete(id) {
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) return false;
    
    orders.splice(index, 1);
    return true;
  }

  static getStats() {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const preparingOrders = orders.filter(o => o.status === 'preparing').length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    
    return {
      totalOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      pendingOrders,
      preparingOrders,
      deliveredOrders
    };
  }
}

module.exports = Order;