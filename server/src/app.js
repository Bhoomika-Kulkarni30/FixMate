import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.js';
import serviceRoutes from './routes/services.js';
import requestRoutes from './routes/serviceRequests.js';

import warrantyRoutes from './routes/warranties.js';

import technicianRoutes from './routes/technicians.js';
import productRoutes from './routes/products.js';
import documentRoutes from './routes/documents.js';
import reviewRoutes from './routes/reviews.js';
import paymentRoutes from './routes/payments.js';
import notificationRoutes from './routes/notifications.js';
import complaintRoutes from './routes/complaints.js';
import historyRoutes from './routes/history.js';
import adminRoutes from './routes/admin.js';

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 400,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/api/health', (req, res) => res.json({ ok: true, name: 'FixMate' }));
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/warranties', warrantyRoutes);
app.use('/api/service-requests', requestRoutes);
app.use('/api/technicians', technicianRoutes);
app.use('/api/products', productRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);
export default app;
