import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Pricing from './models/Pricing.js';

dotenv.config({ path: './server/.env' });

const plans = [
  {
    title: "Basic Court Booking",
    price: 1000,
    description: "Standard access to our high-quality wooden courts. Ideal for casual players and friends.",
    features: ["BWF Standard Wooden Court", "Standard LED Lighting", "Drinking Water"],
    duration: "/ hour",
    isRecommended: false
  },
  {
    title: "Premium Membership",
    price: 1500,
    description: "Our most popular monthly membership for regular players who want the best value.",
    features: ["2 Hours Daily Free Play", "Free Equipment Rentals", "Priority Slot Booking", "Locker Access"],
    duration: "/ month",
    isRecommended: true
  },
  {
    title: "Pro Training Plan",
    price: 5000,
    description: "Advanced training package with professional coaching and tournament preparation.",
    features: ["1-on-1 Coaching Session", "Advanced Drills & Strategy", "Tournament Guidance", "Physiotherapy Support"],
    duration: "/ month",
    isRecommended: false
  }
];

const seedPricing = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/netplay2');
    console.log('MongoDB Connected for seeding...');
    
    // Clear existing
    await Pricing.deleteMany();
    console.log('Existing pricing plans cleared');

    // Insert new
    await Pricing.insertMany(plans);
    console.log('Pricing plans seeded successfully!');
    
    process.exit();
  } catch (err) {
    console.error('Error seeding pricing plans:', err);
    process.exit(1);
  }
};

seedPricing();
