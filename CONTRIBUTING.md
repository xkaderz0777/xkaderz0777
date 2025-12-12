# 🤝 Contributing Guidelines

Thank you for your interest in contributing to the Monorepo Skeleton! This document provides guidelines and standards for contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Pull Request Process](#pull-request-process)
- [Testing Guidelines](#testing-guidelines)
- [Documentation](#documentation)

## 📜 Code of Conduct

This project adheres to the principle of inclusive excellence. Please read and follow our Code of Conduct.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+
- Docker and Docker Compose
- Git

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally
3. Add the upstream repository as a remote

```bash
git clone https://github.com/YOUR_USERNAME/monorepo-skeleton.git
cd monorepo-skeleton
git remote add upstream https://github.com/ORIGINAL_OWNER/monorepo-skeleton.git
```

## 🛠️ Development Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Setup

```bash
cp .env.example .env
# Edit .env with your local configuration
```

### 3. Start Infrastructure

```bash
pnpm docker:up
```

### 4. Verify Setup

```bash
# Check that all services are healthy
curl http://localhost:3001/health

# Start development servers
pnpm dev
```

## 📝 Coding Standards

### TypeScript Guidelines

- Use TypeScript for all new code
- Enable strict mode settings
- Define proper types for all functions, variables, and constants
- Use interfaces for object shapes and types for unions/alises

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

type UserStatus = 'active' | 'inactive' | 'pending';

// ❌ Bad
const user = { id: 1, name: 'John', email: 'john@example.com' };
```

### Code Formatting

We use Prettier for consistent formatting. The configuration is set up to run automatically:

```bash
# Format all code
pnpm lint:fix
```

**Key formatting rules:**
- Use 2 spaces for indentation
- Use single quotes for strings
- Use trailing commas where valid
- Maximum line length: 100 characters

### ESLint Rules

- No unused variables or imports
- No `any` types without explicit reason
- Consistent naming conventions
- Proper error handling

```typescript
// ✅ Good
try {
  const result = await apiCall();
  return { success: true, data: result };
} catch (error) {
  logger.error('API call failed', { error });
  return { success: false, error: error.message };
}

// ❌ Bad
try {
  const result = await apiCall();
  return result;
} catch (error) {
  console.log(error);
}
```

### Naming Conventions

- **Files**: kebab-case (`user-service.ts`)
- **Classes**: PascalCase (`UserService`)
- **Functions & Variables**: camelCase (`getUserById`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Interfaces**: PascalCase with descriptive names (`IUserRepository`)

### File Structure

Follow the established patterns:

```
apps/
├── api/
│   ├── src/
│   │   ├── routes/       # Route handlers
│   │   ├── middleware/   # Express middleware
│   │   ├── services/     # Business logic
│   │   ├── types/        # TypeScript types
│   │   └── index.ts      # Main entry point
│   └── package.json
└── web/
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── hooks/        # Custom React hooks
    │   ├── services/     # API calls
    │   ├── types/        # TypeScript types
    │   ├── utils/        # Utility functions
    │   └── App.tsx       # Main App component
    └── package.json
packages/
└── shared/
    ├── src/
    │   ├── types/        # Shared types
    │   ├── utils/        # Shared utilities
    │   └── index.ts      # Main export
    └── package.json
```

## 🔧 Git Workflow

### Branch Naming

Use descriptive branch names:

- `feature/user-authentication`
- `bugfix/api-timeout-error`
- `refactor/database-layer`
- `docs/api-documentation`
- `chore/dependency-updates`

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/) format:

```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build process, dependency updates

**Examples:**

```bash
feat(api): add user authentication endpoint
fix(web): resolve infinite re-render in UserProfile component
docs(readme): update installation instructions
test(api): add unit tests for user service
chore: update all dependencies to latest version
```

## 🔄 Pull Request Process

### Before Submitting

1. **Update your fork:**
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   ```

2. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes** following the coding standards above

4. **Run quality checks:**
   ```bash
   pnpm lint          # Check code quality
   pnpm typecheck     # Check TypeScript types
   pnpm test          # Run tests
   pnpm build         # Verify builds
   ```

5. **Update documentation** if needed

### PR Checklist

- [ ] Code follows established style guidelines
- [ ] Self-review of code completed
- [ ] Code is well-commented, particularly in complex areas
- [ ] Documentation is updated (if applicable)
- [ ] Tests are added/updated (if applicable)
- [ ] All quality checks pass locally
- [ ] Commit messages follow conventional format
- [ ] PR description clearly describes the changes

### PR Description Template

```markdown
## 📋 Description

Brief description of the changes made.

## 🔧 Changes Made

- Change 1
- Change 2
- Change 3

## 🧪 Testing

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## 📝 Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or properly documented)

## 🔗 Related Issues

Fixes #(issue_number)
```

### Review Process

1. **Automated Checks**: All CI checks must pass
2. **Code Review**: At least one team member must review
3. **Testing**: Changes must be tested in development environment
4. **Documentation**: Ensure documentation is updated if needed

### Merge Requirements

- All CI checks must pass
- At least one approval from code owner
- No unresolved conversations
- Up-to-date with main branch

## 🧪 Testing Guidelines

### Testing Strategy

- **Unit Tests**: Test individual functions and components
- **Integration Tests**: Test interactions between services
- **E2E Tests**: Test complete user workflows

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @apps/api test

# Run tests in watch mode
pnpm test -- --watch

# Run tests with coverage
pnpm test -- --coverage
```

### Test Structure

```typescript
// Example test structure
describe('UserService', () => {
  describe('createUser', () => {
    it('should create a user with valid data', async () => {
      // Arrange
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      // Act
      const result = await userService.createUser(userData);

      // Assert
      expect(result).toBeDefined();
      expect(result.id).toBeDefined();
      expect(result.name).toBe(userData.name);
    });

    it('should throw error for invalid email', async () => {
      // Test implementation
    });
  });
});
```

## 📚 Documentation

### API Documentation

- Document all API endpoints using OpenAPI/Swagger format
- Include request/response examples
- Document error codes and messages

### Code Documentation

- Use JSDoc for function documentation
- Include examples for complex functions
- Keep documentation up-to-date with code changes

```typescript
/**
 * Creates a new user in the system
 * 
 * @param userData - The user data to create
 * @returns Promise that resolves to the created user
 * @throws {ValidationError} If user data is invalid
 * 
 * @example
 * ```typescript
 * const user = await createUser({
 *   name: 'John Doe',
 *   email: 'john@example.com'
 * });
 * ```
 */
async function createUser(userData: CreateUserData): Promise<User> {
  // Implementation
}
```

### README Updates

Update the README.md when:
- Adding new features
- Changing installation procedures
- Modifying environment variables
- Updating scripts or commands

## 🚨 Common Issues

### Common Errors

1. **TypeScript Errors**: Always run `pnpm typecheck` before committing
2. **Build Failures**: Ensure all packages build successfully
3. **Import Issues**: Use proper workspace imports (`@packages/shared`)
4. **Environment Variables**: Check `.env.example` for required variables

### Getting Help

- Check existing issues in the repository
- Ask questions in discussions
- Reach out to maintainers

## 📞 Contact

For questions about contributing, please:
1. Check this guide first
2. Search existing issues
3. Open a new issue with the `question` label

Thank you for contributing to the Monorepo Skeleton! 🎉
