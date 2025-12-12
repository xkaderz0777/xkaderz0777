// Global test setup for Jest
// This file is executed before each test file

// Set default test environment variables
process.env.NODE_ENV = 'test';

// Suppress console logs during tests unless in debug mode
if (!process.env.DEBUG) {
  ['log', 'info', 'warn', 'error'].forEach((method) => {
    console[method] = jest.fn();
  });
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Reset mocks between tests
beforeEach(() => {
  jest.clearAllMocks();
});
