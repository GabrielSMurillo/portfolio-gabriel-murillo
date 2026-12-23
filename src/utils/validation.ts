import { z } from 'zod';
import type { ContactForm } from '@/types';

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').max(50),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters long').max(1000),
  projectType: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const validateContactForm = (data: ContactForm): ContactFormData => {
  return contactFormSchema.parse(data);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
