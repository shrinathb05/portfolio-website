import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { validate } from '../../middlewares/validate.middleware';
import { strictRateLimiter } from '../../middlewares/rate-limit.middleware';

export const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name cannot exceed 100 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().max(150, 'Subject cannot exceed 150 characters').optional().default(''),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters long')
    .max(2000, 'Message cannot exceed 2000 characters'),
  honeypot: z.string().optional(),
});

const contactRouter = Router();

contactRouter.post('/', strictRateLimiter, validate(contactSchema), (req: Request, res: Response) => {
  const { name, email, subject, honeypot } = req.body;

  // Spam Prevention: Honeypot check
  if (honeypot && honeypot.trim() !== '') {
    // Silently succeed to trick automated spam bots
    return res.status(200).json({
      success: true,
      message: 'Thank you for your message.',
      data: { receivedAt: new Date().toISOString() },
    });
  }

  // Log message safely without exposing sensitive credentials
  req.log?.info({ sender: email, name, subjectLength: subject?.length }, 'Contact message submitted');

  return res.status(200).json({
    success: true,
    message: 'Thank you for reaching out! Your message has been received.',
    data: {
      name,
      email,
      subject,
      receivedAt: new Date().toISOString(),
    },
  });
});

export default contactRouter;
