// In-memory user database
const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '1234567890',
    address: '123 Main St, City, State',
    isAdmin: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 2,
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    phone: '0987654321',
    address: '456 Admin Ave, City, State',
    isAdmin: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];

class User {
  static findOne(condition) {
    const user = users.find(u => {
      if (condition.email) return u.email === condition.email;
      if (condition.id) return u.id === condition.id;
      return false;
    });
    return user ? { ...user } : null;
  }

  static create(userData) {
    const newUser = {
      id: users.length + 1,
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(newUser);
    return { ...newUser };
  }

  static findById(id) {
    const user = users.find(u => u.id === id);
    return user ? { ...user } : null;
  }

  static getAll() {
    return users.map(user => ({ ...user }));
  }

  static update(id, updates) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;
    
    users[index] = {
      ...users[index],
      ...updates,
      updatedAt: new Date()
    };
    
    return { ...users[index] };
  }

  static delete(id) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;
    
    users.splice(index, 1);
    return true;
  }
}

module.exports = User;