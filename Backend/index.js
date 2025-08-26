import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';
import blogRoutes from './routes/blog.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

dotenv.config();

process.env.JWT_SECRET = process.env.JWT_SECRET || 'defaultsecret';

app.use(cors({
  origin: 'http://localhost:5173', // adjust to your frontend origin
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// Serve static files for uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const PORT = process.env.PORT || 4001;

const mongoUri = process.env.mongo_uri;

try {
  mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");
} catch (error) {
  console.error("Error connecting to MongoDB:", error);
}

app.use('/', authRoutes);
app.use('/', contactRoutes);
app.use('/', adminRoutes);
app.use('/', blogRoutes);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
