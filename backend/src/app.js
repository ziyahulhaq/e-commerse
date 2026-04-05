import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { authenticate, authorize } from './middleware/authMiddleware.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsPath = path.resolve(__dirname, '../uploads');

app.use(
  cors({
    origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',').map((item) => item.trim()) : true,
    credentials: true
  })
);
app.use(express.json());
app.use(morgan('dev'));

app.use('/uploads', express.static(uploadsPath));

app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', authenticate, authorize('user', 'admin'), cartRoutes);
app.use('/api/orders', authenticate, authorize('user', 'admin'), orderRoutes);
app.use('/api/reviews', authenticate, authorize('user', 'admin'), reviewRoutes);
app.use('/api/user', authenticate, authorize('user', 'admin'), userRoutes);
app.use('/api/admin', authenticate, authorize('admin'), adminRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
