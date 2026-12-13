'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  CheckCircle,
  Clock,
  Globe,
} from 'lucide-react';
import { CONTACT_EMAIL, PROJECT_TYPES, SOCIAL_LINKS } from '@/utils/constants';
import type { ContactForm } from '@/types';

export const Contact: React.FC = () => {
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
      setError('Network error. Please try again.');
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

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: SOCIAL_LINKS.github,
      color: 'hover:text-gray-600',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      color: 'hover:text-blue-600',
    },
    {
      icon: Mail,
      label: 'Email',
      href: SOCIAL_LINKS.email,
      color: 'hover:text-emerald-600',
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let&apos;s connect on US remote AI / Data Engineering roles or Agent Production Readiness sprints
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-6 lg:p-8">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="text-2xl">Send a Message</CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-4">
                      Thank you for reaching out. I&apos;ll respond shortly.
                    </p>
                    <Button onClick={() => setIsSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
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
                        className="w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                        placeholder="Your Name"
                        aria-required="true"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                        placeholder="your.email@company.com"
                        aria-required="true"
                      />
                    </div>

                    <div>
                      <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                        Inquiry Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent text-base"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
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
                        className="w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary focus:border-transparent resize-none text-base"
                        placeholder="Share details about your role, team, or agentic engineering project..."
                        aria-required="true"
                      />
                    </div>

                    {error && (
                      <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg text-red-600 dark:text-red-400 text-sm">
                        {error}
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full"
                      aria-label="Send message to Gabriel Murillo"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Connect Online</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <motion.div
                    key={method.label}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <a
                      href={method.href}
                      target={method.external ? '_blank' : undefined}
                      rel={method.external ? 'noopener noreferrer' : undefined}
                      className="block p-4 border rounded-lg hover:shadow-lg transition-all duration-300 group"
                      aria-label={`Contact via ${method.label}: ${method.value}`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center`}
                        >
                          <method.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium">{method.label}</div>
                          <div className="text-sm text-muted-foreground truncate">
                            {method.value}
                          </div>
                        </div>
                        <div className="text-muted-foreground group-hover:text-primary transition-colors">
                          →
                        </div>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-0 space-y-4">
                <div className="flex items-center gap-4">
                  <Clock className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold">Bogotá, Colombia · UTC-5</h4>
                    <p className="text-sm text-muted-foreground">
                      Direct time zone overlap with US Eastern &amp; Central teams
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Globe className="w-8 h-8 text-primary shrink-0" />
                  <div>
                    <h4 className="font-semibold">English C1 · US Remote Ready</h4>
                    <p className="text-sm text-muted-foreground">
                      Available for full-time US remote roles and Agent Production Readiness sprints
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6">Profiles</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    variant="outline"
                    size="icon"
                    asChild
                    className={social.color}
                  >
                    <a
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-8 border-t"
        >
          <p className="text-muted-foreground mb-2">
            Gabriel Santiago Murillo Barragán
          </p>
          <p className="text-sm text-muted-foreground">
            © {currentYear} Gabriel Santiago Murillo Barragán. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
