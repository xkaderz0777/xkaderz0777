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

// Auth types
export type UserRole = 'creator' | 'admin' | 'support' | 'auditor';
export type KycStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  kycStatus: KycStatus;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export interface SignupRequest {
  email: string;
  password: string;
  name?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ApiError {
  error: string;
  status: number;
}
