import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const UserSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, unique: true },
  password: { type: String, select: false },
  phone: { type: String, unique: true },
  role: { type: String, default: 'user' },
  address: {
    country: String,
    state: String,
    city: String
  },
  hobbies: [String]
});

const User = mongoose.model('User', UserSchema);

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const existingAdmin = await User.findOne({ email: 'admin@netplay.com' });
    if (existingAdmin) {
      console.log('Admin already exists');
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@netplay.com',
      password: hashedPassword,
      phone: '1234567890',
      role: 'admin',
      address: {
        country: 'India',
        state: 'Gujarat',
        city: 'Ahmedabad'
      },
      hobbies: ['Badminton', 'Tennis', 'Running']
    });

    console.log('Admin user created: admin@netplay.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedAdmin();
