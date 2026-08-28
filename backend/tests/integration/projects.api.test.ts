import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../../src/app';
import { jwtService } from '../../src/modules/identity/jwt/jwt.service';
import { prisma } from '../../src/lib/prisma';

describe('Projects API Integration Tests', () => {
  let adminToken: string;
  let userToken: string;
  let createdProjectId: string;
  let createdProjectSlug: string;

  beforeAll(async () => {
    // Generate test JWT tokens
    adminToken = jwtService.generateAccessToken({
      sub: '00000000-0000-0000-0000-000000000001',
      email: 'admin@portfolio.test',
      role: 'ADMIN',
    });

    userToken = jwtService.generateAccessToken({
      sub: '00000000-0000-0000-0000-000000000002',
      email: 'user@portfolio.test',
      role: 'USER',
    });

    // Clean up test projects
    await prisma.projectImage.deleteMany();
    await prisma.projectTechnology.deleteMany();
    await prisma.project.deleteMany();
  });

  afterAll(async () => {
    // Clean up after test suite
    await prisma.projectImage.deleteMany();
    await prisma.projectTechnology.deleteMany();
    await prisma.project.deleteMany();
    await prisma.$disconnect();
  });

  describe('1. Empty Database Operations', () => {
    it('GET /api/v1/projects should return 200 OK with empty items list', async () => {
      const response = await request(app).get('/api/v1/projects');
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.items).toEqual([]);
      expect(response.body.data.pagination.totalItems).toBe(0);
    });

    it('GET /api/v1/projects/:id with non-existent UUID should return 404 Not Found', async () => {
      const response = await request(app).get(
        '/api/v1/projects/00000000-0000-0000-0000-000000000099',
      );
      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain('Project not found');
    });
  });

  describe('2. Authentication & Authorization Security Guards', () => {
    it('POST /api/v1/projects without auth token should return 401 Unauthorized', async () => {
      const response = await request(app).post('/api/v1/projects').send({
        title: 'Test Project',
        description: 'Description of test project',
      });
      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('POST /api/v1/projects with USER role should return 403 Forbidden', async () => {
      const response = await request(app)
        .post('/api/v1/projects')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Test Project',
          description: 'Description of test project',
        });
      expect(response.status).toBe(403);
      expect(response.body.success).toBe(false);
    });
  });

  describe('3. POST /api/v1/projects (Creation & Validation)', () => {
    it('POST /api/v1/projects with invalid payload should return 400 Bad Request', async () => {
      const response = await request(app)
        .post('/api/v1/projects')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'A', // Too short
        });
      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.errors).toBeDefined();
    });

    it('POST /api/v1/projects with valid ADMIN payload should return 201 Created', async () => {
      const response = await request(app)
        .post('/api/v1/projects')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Enterprise Portfolio Platform',
          summary: 'A high-performance DevOps & Full-Stack portfolio platform.',
          description:
            'Detailed description of the enterprise portfolio platform featuring automated CI/CD and modular architecture.',
          isFeatured: true,
          isPublished: true,
          order: 1,
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.title).toBe('Enterprise Portfolio Platform');
      expect(response.body.data.slug).toBe('enterprise-portfolio-platform');

      createdProjectId = response.body.data.id;
      createdProjectSlug = response.body.data.slug;
    });
  });

  describe('4. GET /api/v1/projects (Listing, Searching, Filtering)', () => {
    it('GET /api/v1/projects should return list containing created project', async () => {
      const response = await request(app).get('/api/v1/projects');
      expect(response.status).toBe(200);
      expect(response.body.data.items.length).toBe(1);
      expect(response.body.data.items[0].id).toBe(createdProjectId);
    });

    it('GET /api/v1/projects?search=Enterprise should filter projects correctly', async () => {
      const response = await request(app).get('/api/v1/projects?search=Enterprise');
      expect(response.status).toBe(200);
      expect(response.body.data.items.length).toBe(1);
    });

    it('GET /api/v1/projects?search=NonExistentTerm should return empty items', async () => {
      const response = await request(app).get('/api/v1/projects?search=NonExistentTerm');
      expect(response.status).toBe(200);
      expect(response.body.data.items.length).toBe(0);
    });
  });

  describe('5. GET /api/v1/projects/:id (Read Details)', () => {
    it('GET /api/v1/projects/:id by UUID should return project details', async () => {
      const response = await request(app).get(`/api/v1/projects/${createdProjectId}`);
      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(createdProjectId);
      expect(response.body.data.title).toBe('Enterprise Portfolio Platform');
    });

    it('GET /api/v1/projects/:id by slug should return project details', async () => {
      const response = await request(app).get(`/api/v1/projects/${createdProjectSlug}`);
      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(createdProjectId);
    });
  });

  describe('6. PUT /api/v1/projects/:id (Update)', () => {
    it('PUT /api/v1/projects/:id should update title and generate new slug', async () => {
      const response = await request(app)
        .put(`/api/v1/projects/${createdProjectId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Updated Portfolio System',
          summary: 'Updated summary text.',
        });

      expect(response.status).toBe(200);
      expect(response.body.data.title).toBe('Updated Portfolio System');
      expect(response.body.data.slug).toBe('updated-portfolio-system');
      expect(response.body.data.summary).toBe('Updated summary text.');
    });

    it('PUT /api/v1/projects/:id with non-existent ID should return 404 Not Found', async () => {
      const response = await request(app)
        .put('/api/v1/projects/00000000-0000-0000-0000-000000000099')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          title: 'Will Fail',
        });

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('7. DELETE /api/v1/projects/:id (Soft Deletion)', () => {
    it('DELETE /api/v1/projects/:id should soft delete project', async () => {
      const response = await request(app)
        .delete(`/api/v1/projects/${createdProjectId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('Project deleted successfully');
    });

    it('GET /api/v1/projects/:id after deletion should return 404 Not Found', async () => {
      const response = await request(app).get(`/api/v1/projects/${createdProjectId}`);
      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });
});
