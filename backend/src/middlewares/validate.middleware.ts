import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodError, ZodType } from 'zod';
import { ApiResponse } from '../utils/ApiResponse';
import { formatZodErrors } from '../utils/validation';

export interface IValidationSchema {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

export const validate = (schema: ZodType | IValidationSchema): RequestHandler => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if ('parseAsync' in schema && typeof schema.parseAsync === 'function') {
        req.body = await schema.parseAsync(req.body);
      } else {
        const valSchema = schema as IValidationSchema;
        if (valSchema.body) {
          req.body = await valSchema.body.parseAsync(req.body);
        }
        if (valSchema.query) {
          req.query = (await valSchema.query.parseAsync(req.query)) as typeof req.query;
        }
        if (valSchema.params) {
          req.params = (await valSchema.params.parseAsync(req.params)) as typeof req.params;
        }
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = formatZodErrors(error);
        ApiResponse.badRequest(res, 'Validation failed', formattedErrors);
        return;
      }
      next(error);
    }
  };
};
