module.exports = {
  // Test environment
  testEnvironment: 'node',
  
  // Coverage settings
  collectCoverage: false,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  collectCoverageFrom: [
    'apps/**/*.{ts,tsx}',
    'packages/**/*.{ts,tsx}',
    '!apps/**/*.d.ts',
    '!packages/**/*.d.ts',
    '!apps/**/node_modules/**',
    '!packages/**/node_modules/**',
  ],
  
  // Test patterns
  testMatch: [
    '**/__tests__/**/*.{ts,tsx}',
    '**/*.{test,spec}.{ts,tsx}',
  ],
  
  // Transform settings
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  
  // Module name mapping for monorepo
  moduleNameMapping: {
    '^@packages/shared/(.*)$': '<rootDir>/packages/shared/src/$1',
    '^@apps/api/(.*)$': '<rootDir>/apps/api/src/$1',
    '^@apps/web/(.*)$': '<rootDir>/apps/web/src/$1',
    '^@apps/workers/(.*)$': '<rootDir>/apps/workers/src/$1',
  },
  
  // Test timeout
  testTimeout: 10000,
  
  // Clear mocks between tests
  clearMocks: true,
  restoreMocks: true,
  
  // Verbose output
  verbose: true,
  
  // Projects configuration for monorepo
  projects: [
    {
      displayName: 'Shared Package',
      testMatch: ['<rootDir>/packages/shared/**/__tests__/**/*.{ts,tsx}'],
      preset: undefined,
      setupFilesAfterEnv: ['<rootDir>/packages/shared/jest.setup.js'],
    },
    {
      displayName: 'API App',
      testMatch: ['<rootDir>/apps/api/**/__tests__/**/*.{ts,tsx}'],
      setupFilesAfterEnv: ['<rootDir>/apps/api/jest.setup.js'],
    },
    {
      displayName: 'Web App',
      testMatch: ['<rootDir>/apps/web/**/__tests__/**/*.{ts,tsx}'],
      setupFilesAfterEnv: ['<rootDir>/apps/web/jest.setup.js'],
    },
    {
      displayName: 'Workers App',
      testMatch: ['<rootDir>/apps/workers/**/__tests__/**/*.{ts,tsx}'],
      setupFilesAfterEnv: ['<rootDir>/apps/workers/jest.setup.js'],
    },
  ],
  
  // Global test setup
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
