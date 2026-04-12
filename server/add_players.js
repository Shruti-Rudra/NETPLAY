import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const addPlayers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const players = [
      {
        firstName: 'Shruti',
        middleName: 'Rudra',
        lastName: 'Venkatesh',
        gender: 'Female',
        email: 'shruti123@gmail.com',
        phone: '9879879879',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        languages: ['Telugu', 'English'],
        hobbies: ['Badminton', 'Tennis', 'Dancing'],
        password: 'This1sm@12345'
      },
      {
        firstName: 'Ragini',
        middleName: 'Gupta',
        lastName: 'Suresh',
        gender: 'Female',
        email: 'ragini123@gmail.com',
        phone: '6546546546',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        languages: ['English'],
        hobbies: ['Badminton', 'Tennis', 'Running'],
        password: 'Ragini@123'
      },
      {
        firstName: 'Kashish',
        middleName: 'Patel',
        lastName: 'Ramesh',
        gender: 'Female',
        email: 'kashish123@gmail.com',
        phone: '3213213213',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        languages: ['English', 'Hindi'],
        hobbies: ['Badminton', 'Tennis', 'Gym'],
        password: 'Kashish@123'
      },
      {
        firstName: 'Pinky',
        middleName: 'Gupta',
        lastName: 'Mahesh',
        gender: 'Female',
        email: 'pinky123@gmail.com',
        phone: '1471471471',
        address: { country: 'India', state: 'Gujarat', city: 'Surat' },
        languages: ['Hindi'],
        hobbies: ['Tennis', 'Running', 'Singing'],
        password: 'Pinky@1234'
      }
    ];

    for (const playerData of players) {
      const existing = await User.findOne({ email: playerData.email });
      if (existing) {
        console.log(`Player ${playerData.email} already exists. Skipping.`);
      } else {
        await User.create(playerData);
        console.log(`Player ${playerData.firstName} registered successfully.`);
      }
    }

    console.log('All players processed.');
    process.exit(0);
  } catch (err) {
    console.error('Error adding players:', err);
    process.exit(1);
  }
};

addPlayers();
