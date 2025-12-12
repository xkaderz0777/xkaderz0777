import { requireAuth, requireRole, AuthRequest } from '../middleware';
import { generateTokens } from '../auth';
import { Response, NextFunction } from 'express';

describe('RBAC Middleware', () => {
  let mockReq: Partial<AuthRequest>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;

  beforeEach(() => {
    mockReq = {
      headers: {},
    };
    mockRes = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    mockNext = jest.fn();
  });

  describe('requireAuth middleware', () => {
    it('should reject requests without authorization header', () => {
      requireAuth(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Missing authorization token',
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject requests with invalid token', () => {
      mockReq.headers = {
        authorization: 'Bearer invalid-token',
      };

      requireAuth(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Invalid or expired token',
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should allow valid tokens and set user on request', () => {
      const { accessToken } = generateTokens('user-123', 'test@example.com', 'creator');
      mockReq.headers = {
        authorization: `Bearer ${accessToken}`,
      };

      requireAuth(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockReq.user).toBeDefined();
      expect(mockReq.user?.userId).toBe('user-123');
      expect(mockReq.user?.email).toBe('test@example.com');
    });
  });

  describe('requireRole middleware', () => {
    it('should reject requests without user context', () => {
      const middleware = requireRole('admin');
      mockReq.user = undefined;

      middleware(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Missing authorization token',
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should reject users without required role', () => {
      const middleware = requireRole('admin');
      mockReq.user = {
        userId: 'user-123',
        email: 'test@example.com',
        role: 'creator',
      };

      middleware(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(403);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Insufficient permissions',
      });
      expect(mockNext).not.toHaveBeenCalled();
    });

    it('should allow users with required role', () => {
      const middleware = requireRole('admin');
      mockReq.user = {
        userId: 'user-123',
        email: 'test@example.com',
        role: 'admin',
      };

      middleware(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockRes.status).not.toHaveBeenCalled();
    });

    it('should allow users with any of multiple required roles', () => {
      const middleware = requireRole('admin', 'support');
      mockReq.user = {
        userId: 'user-123',
        email: 'test@example.com',
        role: 'support',
      };

      middleware(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockNext).toHaveBeenCalled();
    });

    it('should reject users without any of the required roles', () => {
      const middleware = requireRole('admin', 'support');
      mockReq.user = {
        userId: 'user-123',
        email: 'test@example.com',
        role: 'creator',
      };

      middleware(mockReq as AuthRequest, mockRes as Response, mockNext);

      expect(mockRes.status).toHaveBeenCalledWith(403);
      expect(mockNext).not.toHaveBeenCalled();
    });
  });
});
