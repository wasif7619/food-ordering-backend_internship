const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    description: "Best pizza in town with fresh ingredients",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: "30-40 min",
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    featured: true,
    isOpen: true,
    address: "123 Pizza Street",
    phone: "111-222-3333",
    hours: "10:00 AM - 11:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 2,
    name: "Burger Barn",
    description: "Juicy burgers with secret sauce",
    cuisine: "American",
    rating: 4.3,
    deliveryTime: "20-30 min",
    minOrder: 8,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    featured: true,
    isOpen: true,
    address: "456 Burger Avenue",
    phone: "222-333-4444",
    hours: "11:00 AM - 10:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 3,
    name: "Sushi Express",
    description: "Fresh sushi and Japanese cuisine",
    cuisine: "Japanese",
    rating: 4.7,
    deliveryTime: "40-50 min",
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
    featured: false,
    isOpen: true,
    address: "789 Sushi Road",
    phone: "333-444-5555",
    hours: "12:00 PM - 10:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 4,
    name: "Taco Fiesta",
    description: "Authentic Mexican tacos and burritos",
    cuisine: "Mexican",
    rating: 4.2,
    deliveryTime: "25-35 min",
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    featured: false,
    isOpen: false,
    address: "101 Taco Lane",
    phone: "444-555-6666",
    hours: "10:00 AM - 9:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 5,
    name: "Curry House",
    description: "Traditional Indian curries and biryanis",
    cuisine: "Indian",
    rating: 4.6,
    deliveryTime: "35-45 min",
    minOrder: 14,
    image: "https://images.unsplash.com/photo-1585937421612-70ca003675ed?w=400&q=80",
    featured: true,
    isOpen: true,
    address: "202 Curry Street",
    phone: "555-666-7777",
    hours: "11:00 AM - 11:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 6,
    name: "Noodle World",
    description: "Chinese noodles and stir-fry dishes",
    cuisine: "Chinese",
    rating: 4.4,
    deliveryTime: "30-40 min",
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80",
    featured: false,
    isOpen: true,
    address: "303 Noodle Avenue",
    phone: "666-777-8888",
    hours: "10:00 AM - 10:00 PM",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

class Restaurant {
  static findAll() {
    return restaurants.map(restaurant => ({ ...restaurant }));
  }

  static findById(id) {
    const restaurant = restaurants.find(r => r.id === id);
    return restaurant ? { ...restaurant } : null;
  }

  static findByCuisine(cuisine) {
    return restaurants
      .filter(r => r.cuisine.toLowerCase() === cuisine.toLowerCase())
      .map(r => ({ ...r }));
  }

  static findFeatured() {
    return restaurants
      .filter(r => r.featured)
      .map(r => ({ ...r }));
  }

  static search(query) {
    const searchTerm = query.toLowerCase();
    return restaurants
      .filter(r => 
        r.name.toLowerCase().includes(searchTerm) ||
        r.description.toLowerCase().includes(searchTerm) ||
        r.cuisine.toLowerCase().includes(searchTerm)
      )
      .map(r => ({ ...r }));
  }

  static create(data) {
    const newRestaurant = {
      id: restaurants.length + 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    restaurants.push(newRestaurant);
    return { ...newRestaurant };
  }

  static update(id, data) {
    const index = restaurants.findIndex(r => r.id === id);
    if (index === -1) return null;
    
    restaurants[index] = {
      ...restaurants[index],
      ...data,
      updatedAt: new Date()
    };
    
    return { ...restaurants[index] };
  }

  static delete(id) {
    const index = restaurants.findIndex(r => r.id === id);
    if (index === -1) return false;
    
    restaurants.splice(index, 1);
    return true;
  }
}

module.exports = Restaurant;