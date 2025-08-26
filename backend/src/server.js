import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDb from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import clientRoutes from './routes/clientRoutes.js';
import invoiceRoutes from './routes/invoiceRoutes.js';
import { auth } from './middleware/auth.js';
import { statsController, meController } from './controllers/userController.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));

connectDb();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const swaggerDoc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'swagger.json')));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

app.use('/api/auth', authRoutes);
app.get('/api/me', auth, meController);
app.get('/api/stats', auth, statsController);
app.use('/api/projects', auth, projectRoutes);
app.use('/api/clients', auth, clientRoutes);
app.use('/api/invoices', auth, invoiceRoutes);

app.get('/', (_req, res) => res.json({ ok: true, service: 'FPM backend' }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend listening on :${port}`));
