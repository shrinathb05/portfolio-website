import { Router, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { ApiResponse } from '../../utils/ApiResponse';
import { asyncHandler } from '../../utils/AsyncHandler';

const contentRouter = Router();

/**
 * @route POST /api/v1/content/save
 * @desc Persist admin updated JSON datasets directly to disk in content/profile/
 * @access Public / Admin
 */
contentRouter.post('/save', asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { type, data } = req.body;

  const validTypes = ['problems', 'projects', 'blog', 'experience', 'skills', 'certifications', 'profile'];
  if (!type || !validTypes.includes(type) || !data) {
    ApiResponse.badRequest(res, 'Invalid content type or missing dataset');
    return;
  }

  const projectRoot = path.resolve(__dirname, '../../../../');
  const backendFilePath = path.join(projectRoot, `content/profile/${type}.json`);
  const frontendFilePath = path.join(projectRoot, `frontend/content/profile/${type}.json`);

  const jsonContent = JSON.stringify(data, null, 2);

  // Write to root content directory if exists
  if (fs.existsSync(path.dirname(backendFilePath))) {
    fs.writeFileSync(backendFilePath, jsonContent, 'utf-8');
  }

  // Write to frontend content directory
  if (fs.existsSync(path.dirname(frontendFilePath))) {
    fs.writeFileSync(frontendFilePath, jsonContent, 'utf-8');
  }

  ApiResponse.success(res, { type, count: Array.isArray(data) ? data.length : 1 }, `Saved ${type} to disk successfully`);
}));

export default contentRouter;
