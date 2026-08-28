import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app';

describe('Contact API Integration Tests', () => {
  it('should successfully submit contact message with valid payload', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        subject: 'Senior Release Engineer Role',
        message: 'Hello Shrinath, we are looking for a Release Engineer with BFSI experience.',
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe('jane.smith@example.com');
  });

  it('should return 400 Bad Request when email is invalid', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({
        name: 'Jane Smith',
        email: 'invalid-email-format',
        subject: 'Role Inquiry',
        message: 'Hello Shrinath, we would like to connect.',
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('should return 400 Bad Request when message is less than 10 characters', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({
        name: 'Jane Smith',
        email: 'jane@example.com',
        subject: 'Hi',
        message: 'Short',
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('should handle honeypot spam submission gracefully with 200 OK', async () => {
    const response = await request(app)
      .post('/api/v1/contact')
      .send({
        name: 'Spam Bot',
        email: 'spambot@example.com',
        subject: 'Spam Subject',
        message: 'This is an automated spam message content.',
        honeypot: 'http://spam-link.com',
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
