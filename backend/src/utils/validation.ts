import { ZodError, ZodType } from 'zod';

export interface IValidationErrorDetail {
  field: string;
  message: string;
}

export const formatZodErrors = (error: ZodError): IValidationErrorDetail[] => {
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
};

export const parseSchema = <T>(schema: ZodType<T>, data: unknown): T => {
  return schema.parse(data);
};
