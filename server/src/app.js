import express from 'express';
import cors from 'cors';
import summarizeRoutes from './routes/summarizeRoutes.js';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';

const app = express();

app.use(
  cors({
    origin: env.clientOrigin || (env.nodeEnv === 'production' ? false : true),
    methods: ['GET', 'POST'],
  }),
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.get('/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

app.use('/api/summarize', summarizeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
