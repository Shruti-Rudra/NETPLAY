import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import PlayerHireProfile from './models/PlayerHireProfile.js';
import CoachProfile from './models/CoachProfile.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing players/coaches to avoid duplicates during seeding
    // (Optional, but safer for a clean 10/10 state)
    // await User.deleteMany({ role: { $in: ['player', 'coach'] } });
    // await PlayerHireProfile.deleteMany({});
    // await CoachProfile.deleteMany({});

    const playersData = [
      { firstName: 'Arjun', lastName: 'Singh', email: 'arjun@example.com', phone: '9000000001', skillLevel: 'Advanced', price: 500 },
      { firstName: 'Sania', lastName: 'Mirza', email: 'sania@example.com', phone: '9000000002', skillLevel: 'Advanced', price: 800 },
      { firstName: 'Rohan', lastName: 'Bopanna', email: 'rohan@example.com', phone: '9000000003', skillLevel: 'Intermediate', price: 400 },
      { firstName: 'Prakash', lastName: 'Padukone', email: 'prakash@example.com', phone: '9000000004', skillLevel: 'Advanced', price: 1000 },
      { firstName: 'Saina', lastName: 'Nehwal', email: 'saina@example.com', phone: '9000000005', skillLevel: 'Advanced', price: 750 },
      { firstName: 'Kidambi', lastName: 'Srikanth', email: 'kidambi@example.com', phone: '9000000006', skillLevel: 'Intermediate', price: 450 },
      { firstName: 'Ashwini', lastName: 'Ponnappa', email: 'ashwini@example.com', phone: '9000000007', skillLevel: 'Beginner', price: 300 },
      { firstName: 'Satwik', lastName: 'Rankireddy', email: 'satwik@example.com', phone: '9000000008', skillLevel: 'Intermediate', price: 550 },
      { firstName: 'Chirag', lastName: 'Shetty', email: 'chirag@example.com', phone: '9000000009', skillLevel: 'Advanced', price: 600 },
      { firstName: 'Lakshya', lastName: 'Sen', email: 'lakshya@example.com', phone: '9000000010', skillLevel: 'Advanced', price: 700 }
    ];

    const coachesData = [
      { firstName: 'Pullela', lastName: 'Gopichand', email: 'gopichand@example.com', phone: '8000000001', sport: 'Badminton', exp: 20, price: 2000 },
      { firstName: 'Zeeshan', lastName: 'Ali', email: 'zeeshan@example.com', phone: '8000000002', sport: 'Tennis', exp: 15, price: 1500 },
      { firstName: 'Vimal', lastName: 'Kumar', email: 'vimal@example.com', phone: '8000000003', sport: 'Badminton', exp: 25, price: 1800 },
      { firstName: 'Aparna', lastName: 'Popat', email: 'aparna@example.com', phone: '8000000004', sport: 'Badminton', exp: 12, price: 1200 },
      { firstName: 'Leander', lastName: 'Paes', email: 'leander@example.com', phone: '8000000005', sport: 'Tennis', exp: 30, price: 3000 },
      { firstName: 'Mahesh', lastName: 'Bhupathi', email: 'mahesh@example.com', phone: '8000000006', sport: 'Tennis', exp: 28, price: 2500 },
      { firstName: 'Jwala', lastName: 'Gutta', email: 'jwala@example.com', phone: '8000000007', sport: 'Badminton', exp: 10, price: 1100 },
      { firstName: 'Anand', lastName: 'Amritraj', email: 'anand@example.com', phone: '8000000008', sport: 'Tennis', exp: 35, price: 2200 },
      { firstName: 'Vijay', lastName: 'Amritraj', email: 'vijay@example.com', phone: '8000000009', sport: 'Tennis', exp: 40, price: 2800 },
      { firstName: 'Deepankar', lastName: 'Bhattacharya', email: 'deepankar@example.com', phone: '8000000010', sport: 'Badminton', exp: 18, price: 1400 }
    ];

    console.log('Seeding Players...');
    for (const p of playersData) {
      let user = await User.findOne({ email: p.email });
      if (!user) {
        user = await User.create({
          firstName: p.firstName,
          lastName: p.lastName,
          email: p.email,
          phone: p.phone,
          password: 'Password@123',
          role: 'player',
          address: { country: 'India', state: 'Gujarat', city: 'Surat' },
          hobbies: ['Badminton', 'Tennis', 'Running']
        });
      }
      await PlayerHireProfile.findOneAndUpdate(
        { user: user._id },
        {
          user: user._id,
          skillLevel: p.skillLevel,
          pricePerHour: p.price,
          isAvailable: true,
          availability: [{ date: new Date(), startTime: '09:00', endTime: '18:00' }]
        },
        { upsert: true, new: true }
      );
    }

    console.log('Seeding Coaches...');
    for (const c of coachesData) {
      let user = await User.findOne({ email: c.email });
      if (!user) {
        user = await User.create({
          firstName: c.firstName,
          lastName: c.lastName,
          email: c.email,
          phone: c.phone,
          password: 'Password@123',
          role: 'coach',
          address: { country: 'India', state: 'Gujarat', city: 'Surat' },
          hobbies: ['Tennis', 'Gym', 'Running']
        });
      }
      await CoachProfile.findOneAndUpdate(
        { user: user._id },
        {
          user: user._id,
          sportType: c.sport,
          experience: c.exp,
          pricePerSession: c.price,
          availability: [{ date: new Date(), startTime: '08:00', endTime: '20:00' }]
        },
        { upsert: true, new: true }
      );
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
