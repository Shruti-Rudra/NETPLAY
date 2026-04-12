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
        console.log('MongoDB Connected to add admins...');

        const admins = [
            {
                firstName: 'Admin',
                lastName: 'One',
                email: 'admin123@gmail.com',
                password: 'Admin123@',
                phone: '1112223334',
                role: 'admin',
                gender: 'Other',
                address: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
                hobbies: ['Administering', 'Management', 'Testing']
            },
            {
                firstName: 'Admin',
                lastName: 'Two',
                email: 'netplay123@gmail.com',
                password: 'Netplay123@',
                phone: '4443332221',
                role: 'admin',
                gender: 'Other',
                address: { country: 'India', state: 'Gujarat', city: 'Ahmedabad' },
                hobbies: ['Networking', 'Support', 'Quality']
            }
        ];

        for (const adminData of admins) {
            const existingUser = await User.findOne({ email: adminData.email });
            if (existingUser) {
                console.log(`User with email ${adminData.email} already exists. Updating role to admin...`);
                existingUser.role = 'admin';
                await existingUser.save();
            } else {
                await User.create(adminData);
                console.log(`Admin created: ${adminData.email}`);
            }
        }

        console.log('Done adding admins.');
        process.exit(0);
    } catch (err) {
        console.error('Error adding admins:', err);
        process.exit(1);
    }
};

addAdmins();
