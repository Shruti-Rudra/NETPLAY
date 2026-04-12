// Simple In-Memory database for local development without MongoDB
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class MockDB {
  constructor() {
    this.users = [];
    this.bookings = [];
    this._init();
  }

  _init() {
    // Add a default user for testing
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync('123456', salt);
    
    this.users.push({
      _id: 'mock_user_1',
      name: 'Default User',
      email: 'test@test.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'user',
      createdAt: new Date()
    });
  }

  // User Methods
  async findUserByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  async findUserById(id) {
    return this.users.find(u => u._id === id);
  }

  async createUser(userData) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password, salt);
    
    const newUser = {
      _id: `mock_user_${Date.now()}`,
      ...userData,
      password: hashedPassword,
      role: userData.role || 'user',
      createdAt: new Date()
    };
    this.users.push(newUser);
    return newUser;
  }

  // Booking Methods
  async getBookings(userId, role) {
    if (role === 'admin') return this.bookings;
    return this.bookings.filter(b => b.user === userId);
  }

  async createBooking(bookingData) {
    const newBooking = {
      _id: `mock_booking_${Date.now()}`,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date()
    };
    this.bookings.push(newBooking);
    return newBooking;
  }
}

const mockDB = new MockDB();
export default mockDB;
