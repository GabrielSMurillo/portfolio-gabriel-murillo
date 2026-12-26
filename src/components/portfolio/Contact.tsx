'use client';

import Link from 'next/link';
import * as m from 'motion/react-m';
import { Github, Linkedin } from '@/components/icons';
import { ContactForm } from '@/components/ContactForm';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Mail, Clock, Globe, ListChecks, Wrench } from 'lucide-react';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/utils/constants';

export function Contact() {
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
    <section id="contact" className="bg-linear-to-b from-muted/20 to-background py-14 sm:py-20">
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
                <ContactForm />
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
                <div className="flex items-center gap-4">
                  <Wrench className="h-8 w-8 shrink-0 text-primary" />
                  <div>
                    <h4 className="font-semibold">Already have an agent?</h4>
                    <Link
                      href="/sprint"
                      className="text-sm text-primary underline underline-offset-4 hover:no-underline"
                    >
                      See the three-week readiness sprint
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
