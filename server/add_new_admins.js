import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const addAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const admins = [
      {
        firstName: 'System',
        lastName: 'Admin',
        email: 'admin123@gmail.com',
        password: 'Admin123@',
        phone: '1111111111',
        role: 'admin',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        hobbies: ['Badminton', 'Tennis', 'Running']
      },
      {
        firstName: 'NetPlay',
        lastName: 'Admin',
        email: 'netplay123@gmail.com',
        password: 'Netplay123@',
        phone: '2222222222',
        role: 'admin',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        hobbies: ['Badminton', 'Tennis', 'Gym']
      }
    ];

    for (const adminData of admins) {
      const existing = await User.findOne({ email: adminData.email });
      if (existing) {
        console.log(`Admin ${adminData.email} already exists. Updating role...`);
        existing.role = 'admin';
        await existing.save();
      } else {
        await User.create(adminData);
        console.log(`Admin ${adminData.email} created successfully.`);
      }
    }

    console.log('All admins processed.');
    process.exit(0);
  } catch (err) {
    console.error('Error adding admins:', err);
    process.exit(1);
  }
};

addAdmins();
