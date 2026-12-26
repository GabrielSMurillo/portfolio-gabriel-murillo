'use client';

import React, { useState } from 'react';
import * as m from 'motion/react-m';
import { CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROJECT_TYPES } from '@/utils/constants';
import type { ContactForm as ContactFormValues } from '@/types';

type ContactFormProps = {
  /** The option selected at first. */
  topic?: (typeof PROJECT_TYPES)[number];
  placeholder?: string;
};

export function ContactForm({
  topic = PROJECT_TYPES[0],
  placeholder = 'Share details about your role, team, or agentic engineering project...',
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormValues>({
    name: '',
    email: '',
    projectType: topic,
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          projectType: topic,
          message: '',
        });
      } else {
        setError(data.error || 'Failed to send message. Please try again.');
      }
    } catch (submitError) {
      console.error('Error submitting form:', submitError);
      setError('Your message was not sent. Please use the email link on this page.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return isSubmitted ? (
    <m.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-8 text-center"
    >
      <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
      <h3 className="mb-2 text-xl font-semibold">Message sent</h3>
      <p className="mb-4 text-muted-foreground">
        Thank you for reaching out. I&apos;ll respond shortly.
      </p>
      <Button onClick={() => setIsSubmitted(false)} variant="outline">
        Send Another Message
      </Button>
    </m.div>
  ) : (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          minLength={2}
          maxLength={50}
          className="w-full rounded-lg border bg-background px-4 py-3 text-base focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="Your Name"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          className="w-full rounded-lg border bg-background px-4 py-3 text-base focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder="your.email@company.com"
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="projectType" className="mb-2 block text-sm font-medium">
          What is it about?
        </label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleInputChange}
          className="w-full rounded-lg border bg-background px-4 py-3 text-base focus:border-transparent focus:ring-2 focus:ring-primary"
        >
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          required
          minLength={10}
          maxLength={1000}
          rows={4}
          className="w-full resize-none rounded-lg border bg-background px-4 py-3 text-base focus:border-transparent focus:ring-2 focus:ring-primary"
          placeholder={placeholder}
          aria-required="true"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <Button type="submit" variant="glow" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
