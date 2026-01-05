const menuItems = [
  {
    id: 1,
    restaurantId: 1,
    name: "Margherita Pizza",
    description: "Classic pizza with fresh mozzarella and basil",
    price: 12.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&q=80",
    vegetarian: true,
    bestseller: true,
    available: true,
    preparationTime: 20,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Pepperoni Pizza",
    description: "Spicy pepperoni with mozzarella cheese",
    price: 14.99,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
    vegetarian: false,
    bestseller: true,
    available: true,
    preparationTime: 20,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    restaurantId: 2,
    name: "Classic Burger",
    description: "Beef patty with lettuce, tomato, and special sauce",
    price: 9.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    vegetarian: false,
    bestseller: true,
    available: true,
    preparationTime: 15,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 4,
    restaurantId: 2,
    name: "Veggie Burger",
    description: "Plant-based patty with fresh vegetables",
    price: 8.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80",
    vegetarian: true,
    bestseller: false,
    available: true,
    preparationTime: 15,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 5,
    restaurantId: 3,
    name: "Salmon Sushi Set",
    description: "8 pieces of fresh salmon sushi",
    price: 18.99,
    category: "Sushi",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
    vegetarian: false,
    bestseller: true,
    available: true,
    preparationTime: 25,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 6,
    restaurantId: 3,
    name: "California Roll",
    description: "Crab, avocado, and cucumber roll",
    price: 12.99,
    category: "Sushi",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80",
    vegetarian: false,
    bestseller: false,
    available: true,
    preparationTime: 15,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 7,
    restaurantId: 1,
    name: "Garlic Bread",
    description: "Freshly baked bread with garlic butter",
    price: 4.99,
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&q=80",
    vegetarian: true,
    bestseller: true,
    available: true,
    preparationTime: 10,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 8,
    restaurantId: 2,
    name: "French Fries",
    description: "Crispy golden fries",
    price: 3.99,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&q=80",
    vegetarian: true,
    bestseller: false,
    available: true,
    preparationTime: 8,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

class MenuItem {
  static findAll() {
    return menuItems.map(item => ({ ...item }));
  }

  static findById(id) {
    const item = menuItems.find(m => m.id === id);
    return item ? { ...item } : null;
  }

  static findByRestaurant(restaurantId) {
    return menuItems
      .filter(m => m.restaurantId === restaurantId)
      .map(m => ({ ...m }));
  }

  static findByCategory(category) {
    return menuItems
      .filter(m => m.category.toLowerCase() === category.toLowerCase())
      .map(m => ({ ...m }));
  }

  static search(query) {
    const searchTerm = query.toLowerCase();
    return menuItems
      .filter(m => 
        m.name.toLowerCase().includes(searchTerm) ||
        m.description.toLowerCase().includes(searchTerm) ||
        m.category.toLowerCase().includes(searchTerm)
      )
      .map(m => ({ ...m }));
  }

  static getCategories() {
    const categories = [...new Set(menuItems.map(item => item.category))];
    return ['All', ...categories];
  }

  static create(data) {
    const newItem = {
      id: menuItems.length + 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    menuItems.push(newItem);
    return { ...newItem };
  }

  static update(id, data) {
    const index = menuItems.findIndex(m => m.id === id);
    if (index === -1) return null;
    
    menuItems[index] = {
      ...menuItems[index],
      ...data,
      updatedAt: new Date()
    };
    
    return { ...menuItems[index] };
  }

  static delete(id) {
    const index = menuItems.findIndex(m => m.id === id);
    if (index === -1) return false;
    
    menuItems.splice(index, 1);
    return true;
  }
}

module.exports = MenuItem;