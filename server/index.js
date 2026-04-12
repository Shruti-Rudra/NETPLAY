import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import morgan from 'morgan';
import connectDB from './config/db.js';
import errorHandler from './middleware/error.js';

// Route files
import auth from './routes/auth.js';
import users from './routes/users.js';
import bookings from './routes/bookings.js';
import payments from './routes/payments.js';
import reviews from './routes/reviews.js';
import matches from './routes/matches.js';
import players from './routes/players.js';
import coaches from './routes/coaches.js';
import pricing from './routes/pricing.js';

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Request logger (temporary for debugging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Enable CORS
app.use(cors());

// Set security headers
app.use(helmet());

// Sanitize data
app.use(mongoSanitize());

// Prevent XSS attacks
app.use(xss());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Mount routers
app.use('/api/auth', auth);
app.use('/api/users', users);
app.use('/api/bookings', bookings);
app.use('/api/payments', payments);
app.use('/api/reviews', reviews);
app.use('/api/matches', matches);
app.use('/api/players', players);
app.use('/api/coaches', coaches);
app.use('/api/pricing', pricing);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
