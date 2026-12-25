'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import * as m from 'motion/react-m';
import { Github, Linkedin } from '@/components/icons';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Mail, Send, CheckCircle, Clock, Globe, ListChecks } from 'lucide-react';
import { CONTACT_EMAIL, PROJECT_TYPES, SOCIAL_LINKS } from '@/utils/constants';
import type { ContactForm } from '@/types';

export function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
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
          projectType: PROJECT_TYPES[0],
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

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: CONTACT_EMAIL,
      href: SOCIAL_LINKS.email,
      external: false,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/gabriel-santiago-murillo01',
      href: SOCIAL_LINKS.linkedin,
      external: true,
      color: 'from-sky-500 to-indigo-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/GabrielSMurillo',
      href: SOCIAL_LINKS.github,
      external: true,
      color: 'from-slate-600 to-slate-800',
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <section id="contact" className="bg-linear-to-b from-muted/20 to-background py-20">
      <div className="container mx-auto px-6">
        <SectionHeading title="Get in touch">
          Tell me about the role or the agent you want to put in production
        </SectionHeading>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Form */}
          <Reveal x={-40} y={0} className="min-w-0">
            <Card className="p-6 lg:p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl">Send a message</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                {isSubmitted ? (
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
                        placeholder="Share details about your role, team, or agentic engineering project..."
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
                )}
              </CardContent>
            </Card>
          </Reveal>

          {/* Contact Info */}
          <Reveal x={40} y={0} className="min-w-0 space-y-8">
            {/* Contact Methods */}
            <div>
              <h3 className="mb-6 text-xl font-semibold">Or reach me directly</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <m.div key={method.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <a
                      href={method.href}
                      target={method.external ? '_blank' : undefined}
                      rel={method.external ? 'noopener noreferrer' : undefined}
                      className="group block rounded-lg border p-4 transition-all duration-300 hover:shadow-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`h-12 w-12 bg-linear-to-br ${method.color} flex items-center justify-center rounded-lg`}
                        >
                          <method.icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-medium">{method.label}</div>
                          <div className="truncate text-sm text-muted-foreground">
                            {method.value}
                          </div>
                        </div>
                        <div className="text-muted-foreground transition-colors group-hover:text-primary">
                          →
                        </div>
                      </div>
                    </a>
                  </m.div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <Card className="border-primary/20 bg-linear-to-r from-primary/5 to-secondary/5 p-6">
              <CardContent className="space-y-4 p-0">
                <div className="flex items-center gap-4">
                  <Clock className="h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold">Bogotá, Colombia (UTC-5)</h4>
                    <p className="text-sm text-muted-foreground">
                      Same working day as US Eastern and Central teams
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Globe className="h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold">English C1, Spanish native</h4>
                    <p className="text-sm text-muted-foreground">
                      Available for full-time remote roles and short contracts
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <ListChecks className="h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold">Hiring for a role?</h4>
                    <Link
                      href="/fit"
                      className="text-sm text-primary underline underline-offset-4 hover:no-underline"
                    >
                      Compare a job description with my profile
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <footer className="mt-16 flex flex-wrap justify-between gap-3 border-t pt-8 text-sm text-muted-foreground">
          <p>© {currentYear} Gabriel Santiago Murillo Barragán</p>
          <a
            className="underline underline-offset-4 hover:text-foreground"
            href="https://github.com/GabrielSMurillo/portfolio-gabriel-murillo"
          >
            Source code of this site
          </a>
        </footer>
      </div>
    </section>
  );
}
