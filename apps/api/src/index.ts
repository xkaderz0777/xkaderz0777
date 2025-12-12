import 'dotenv/config';
import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createHealthCheck } from '@packages/shared';
import authRoutes from './routes/auth';
import { requireAuth, requireRole, AuthRequest } from './middleware';

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (_req, res) => {
  const uptime = process.uptime();
  res.json(createHealthCheck(uptime));
});

app.get('/api/v1/status', (_req, res) => {
  res.json({
    status: 'ok',
    service: '@apps/api',
    timestamp: new Date().toISOString(),
  });
});

// Auth routes
app.use('/auth', authRoutes);

// Admin health endpoint - requires admin role
app.get('/admin/health', requireAuth, requireRole('admin'), (_req, res) => {
  const uptime = process.uptime();
  res.json({
    ...createHealthCheck(uptime),
    admin: true,
  });
});

// Example API endpoint (protected)
app.get('/api/v1/users', requireAuth, (req: AuthRequest, res) => {
  res.json({
    users: [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    ],
    requestedBy: req.user?.email,
  });
});

app.post('/api/v1/users', (req, res): void => {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400).json({
      error: 'Name and email are required',
    });
    return;
  }

  res.status(201).json({
    id: Date.now(),
    name,
    email,
    createdAt: new Date().toISOString(),
  });
});

// 404 handler
app.use('*', (_req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: _req.originalUrl,
  });
});

// Error handler
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔍 Status: http://localhost:${PORT}/api/v1/status`);
});

export default app;
