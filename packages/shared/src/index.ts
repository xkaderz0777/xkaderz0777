// Shared types and utilities
export interface DatabaseConfig {
  url: string;
}

export interface RedisConfig {
  url: string;
}

export interface S3Config {
  endpoint: string;
  key: string;
  secret: string;
}

export interface AppConfig {
  nodeEnv: string;
  jwtSecret: string;
  database: DatabaseConfig;
  redis: RedisConfig;
  s3: S3Config;
}

export interface HealthCheck {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  uptime: number;
}

export const createHealthCheck = (uptime: number): HealthCheck => ({
  status: 'healthy',
  timestamp: new Date().toISOString(),
  uptime,
});
