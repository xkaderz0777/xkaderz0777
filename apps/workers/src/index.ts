import Queue from 'bull';
import Redis from 'ioredis';
import { createHealthCheck } from '@packages/shared';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

// Create queues
const emailQueue = new Queue('email', process.env.REDIS_URL || 'redis://localhost:6379');
const dataProcessingQueue = new Queue(
  'data-processing',
  process.env.REDIS_URL || 'redis://localhost:6379'
);

// Job processors
emailQueue.process('send-welcome', async job => {
  console.log('📧 Processing welcome email job:', job.data);
  // Simulate email sending
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log('✅ Welcome email sent successfully');
  return { success: true };
});

dataProcessingQueue.process('process-user-data', async job => {
  console.log('🔄 Processing user data job:', job.data);
  // Simulate data processing
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log('✅ User data processed successfully');
  return { success: true, processed: job.data };
});

// Health check endpoint for workers
const workerHealthCheck = async () => {
  try {
    await redis.ping();
    return createHealthCheck(process.uptime());
  } catch (error) {
    return {
      status: 'unhealthy' as const,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
};

// Start workers
const startWorkers = async () => {
  console.log('🚀 Starting Workers service...');

  // Add some example jobs
  await emailQueue.add(
    'send-welcome',
    {
      to: 'user@example.com',
      template: 'welcome',
    },
    { attempts: 3, backoff: 5000 }
  );

  await dataProcessingQueue.add(
    'process-user-data',
    {
      userId: 123,
      action: 'signup',
    },
    { attempts: 3, backoff: 5000 }
  );

  console.log('📊 Workers service started successfully');
  console.log('📧 Email queue: ready');
  console.log('🔄 Data processing queue: ready');

  // Log health check every 30 seconds
  setInterval(async () => {
    const health = await workerHealthCheck();
    console.log(`💓 Worker health: ${health.status} (uptime: ${Math.floor(health.uptime)}s)`);
  }, 30000);
};

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('🛑 Shutting down workers gracefully...');
  await emailQueue.close();
  await dataProcessingQueue.close();
  await redis.disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('🛑 Shutting down workers gracefully...');
  await emailQueue.close();
  await dataProcessingQueue.close();
  await redis.disconnect();
  process.exit(0);
});

startWorkers().catch(error => {
  console.error('❌ Failed to start workers:', error);
  process.exit(1);
});
