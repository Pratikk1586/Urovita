import { z } from 'zod';

// Phone number regex validation (10-digit starting with 6-9)
const phoneRegex = /^[6-9]\d{9}$/;

export const appointmentSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  phone: z.string().regex(phoneRegex, 'Enter a valid 10-digit mobile number'),
  date: z.string().refine((val) => {
    const selected = new Date(val);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selected >= today;
  }, { message: 'Date cannot be in the past' }),
  treatment: z.string().min(1, 'Please select a treatment'),
  message: z.string().optional()
});

export const AppointmentInput = appointmentSchema;


export const contactSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Enter a valid 10-digit mobile number'),
  message: z.string().min(10, 'Message must be at least 10 characters long')
});

export const chatMessageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
  language: z.enum(['en', 'hi']),
  history: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().min(1)
    })
  )
});
