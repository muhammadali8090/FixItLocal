import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolves __dirname in ES modules and loads .env from project root
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { errorHandler } from './middleware/errorMiddleware.js';

// ─── Route Imports ────────────────────────────────────────────────────────────
import authRoutes from './routes/authRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import listingRoutes from './routes/listingRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// ─── Seed Imports ─────────────────────────────────────────────────────────────
import { seedAdminUser } from './services/authService.js';
import { seedCategories } from './services/categoryService.js';
import { seedTechnicians } from './services/listingService.js';
import ApplianceCategory from './models/ApplianceCategory.js';
import User from './models/User.js';
import TechnicianListing from './models/TechnicianListing.js';

// ─── Config ───────────────────────────────────────────────────────────────────
const app = express();
const PORT     = process.env.PORT      || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/my_db';

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) =>
  res.json({ success: true, message: 'Server is running' })
);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

// ─── DB + Server Bootstrap ────────────────────────────────────────────────────
async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('[DB] Connected to MongoDB');

    // Run seeders in order
    await seedAdminUser();
    console.log('[SEED] Admin user seeded');

    await seedCategories();
    console.log('[SEED] Appliance categories seeded');

    const categories = await ApplianceCategory.find().limit(5);
    const categoryIds = categories.map((c) => c._id);
    await seedTechnicians(categoryIds);
    console.log('[SEED] Technician listings seeded');

    // Link the technician demo user to an approved listing
    const techUser = await User.findOne({ email: 'tech@fixitlocal.com' });
    if (techUser) {
      await TechnicianListing.updateOne(
        { email: 'rajesh@example.com', status: 'approved', userId: null },
        { $set: { userId: techUser._id } }
      );
      console.log('[SEED] Technician user linked to listing');
    }

    app.listen(PORT, () => {
      console.log(`[SERVER] Running on port ${PORT}`);
    });
  } catch (err) {
    console.error('[STARTUP] Failed to start server:', err);
    process.exit(1);
  }
}

start();
