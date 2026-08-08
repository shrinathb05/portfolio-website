import rateLimit from 'express-rate-limit';

/**
 * Standard Rate Limiter for general public browsing API endpoints.
 * 100 requests per 15-minute window per IP.
 */
export const standardRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP address, please try again after 15 minutes.',
  },
});

/**
 * Strict Rate Limiter for authentication & contact submission endpoints.
 * 10 requests per 15-minute window per IP to prevent brute-force attacks.
 */
export const strictRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication or form submission attempts. Please try again after 15 minutes.',
  },
});
