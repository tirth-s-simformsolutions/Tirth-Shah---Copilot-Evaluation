import express, { Application } from 'express';
import morgan from 'morgan';
import healthRoutes from './routes/health.routes';
import taskRoutes from './routes/task.routes';
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

// Request logging middleware with custom format
morgan.token('execution-time', (req, res) => {
  const responseTime = res.getHeader('X-Response-Time');
  return responseTime ? `${responseTime}ms` : '-';
});

app.use(morgan((tokens, req, res) => {
  return `[${tokens.method(req, res)}] ${tokens.url(req, res)} - Execution time: ${tokens['response-time'](req, res)}ms`;
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', healthRoutes);
app.use('/tasks', taskRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
