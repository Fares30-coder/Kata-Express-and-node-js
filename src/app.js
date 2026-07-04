import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './swagger.js';
import { authMiddleware } from './middlewares/auth.js';
import authRoutes from './routes/authRoute.js';
import userRoutes from './routes/userRoute.js';
import placeRoutes from './routes/placeRoute.js';
import passRoutes from './routes/passRoute.js';
import accessRoutes from './routes/accessRoute.js';

const app = express();

app.use(cors());
app.use(bodyParser.json());

// public routes
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/auth', authRoutes);

// protected routes
app.use('/users',  authMiddleware, userRoutes);
app.use('/users',  authMiddleware, accessRoutes);
app.use('/places', authMiddleware, placeRoutes);
app.use('/passes', authMiddleware, passRoutes);

export default app;