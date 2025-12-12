import {
  hashPassword,
  comparePassword,
  validatePassword,
  validateEmail,
  generateTokens,
  verifyAccessToken,
  hashToken,
} from '../auth';

describe('Auth utilities', () => {
  describe('Password hashing', () => {
    it('should hash a password', async () => {
      const password = 'TestPassword123';
      const hash = await hashPassword(password);
      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
    });

    it('should compare correct passwords', async () => {
      const password = 'TestPassword123';
      const hash = await hashPassword(password);
      const isMatch = await comparePassword(password, hash);
      expect(isMatch).toBe(true);
    });

    it('should reject incorrect passwords', async () => {
      const password = 'TestPassword123';
      const hash = await hashPassword(password);
      const isMatch = await comparePassword('WrongPassword', hash);
      expect(isMatch).toBe(false);
    });
  });

  describe('Password validation', () => {
    it('should validate strong passwords', () => {
      const result = validatePassword('ValidPassword123');
      expect(result.valid).toBe(true);
    });

    it('should reject passwords shorter than 8 characters', () => {
      const result = validatePassword('Short1');
      expect(result.valid).toBe(false);
      expect(result.message).toBeDefined();
    });

    it('should accept exactly 8 character passwords', () => {
      const result = validatePassword('Pass1234');
      expect(result.valid).toBe(true);
    });
  });

  describe('Email validation', () => {
    it('should validate correct email formats', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user+tag@domain.co.uk')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(validateEmail('notanemail')).toBe(false);
      expect(validateEmail('missing@domain')).toBe(false);
      expect(validateEmail('missing.domain@')).toBe(false);
    });
  });

  describe('JWT tokens', () => {
    it('should generate valid access and refresh tokens', () => {
      const tokens = generateTokens('user-123', 'test@example.com', 'creator');
      expect(tokens.accessToken).toBeDefined();
      expect(tokens.refreshToken).toBeDefined();
      expect(typeof tokens.accessToken).toBe('string');
      expect(typeof tokens.refreshToken).toBe('string');
    });

    it('should verify valid access tokens', () => {
      const tokens = generateTokens('user-123', 'test@example.com', 'admin');
      const payload = verifyAccessToken(tokens.accessToken);
      expect(payload).toBeDefined();
      expect(payload?.userId).toBe('user-123');
      expect(payload?.email).toBe('test@example.com');
      expect(payload?.role).toBe('admin');
    });

    it('should reject invalid tokens', () => {
      const payload = verifyAccessToken('invalid.token.here');
      expect(payload).toBeNull();
    });

    it('should include role in token payload', () => {
      const tokens = generateTokens('user-123', 'test@example.com', 'support');
      const payload = verifyAccessToken(tokens.accessToken);
      expect(payload?.role).toBe('support');
    });
  });

  describe('Token hashing', () => {
    it('should hash tokens consistently', () => {
      const token = 'sample-refresh-token-value';
      const hash1 = hashToken(token);
      const hash2 = hashToken(token);
      expect(hash1).toBe(hash2);
    });

    it('should produce different hashes for different tokens', () => {
      const hash1 = hashToken('token1');
      const hash2 = hashToken('token2');
      expect(hash1).not.toBe(hash2);
    });
  });
});
