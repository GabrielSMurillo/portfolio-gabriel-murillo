'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { ArrowRight, ExternalLink, MapPin, Globe, Github, Linkedin, Mail } from 'lucide-react';
import {
  FloatingParticles,
  TwinklingStars,
  EnergyWaves,
} from '../animations';
import Link from 'next/link';
import { MagneticButton } from '../animations/MagneticEffects';
import { SOCIAL_LINKS } from '@/utils/constants';

export const Hero: React.FC = React.memo(() => {
  return (
    <EnergyWaves>
      <section className="min-h-screen pt-24 pb-16 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {/* Background Animations */}
        <FloatingParticles className="opacity-20" />
        <TwinklingStars />

        {/* Background Effects */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1fr,400px] gap-12 items-center">
            {/* Left Content */}
            <div className="max-w-3xl">
              {/* Greeting */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-4"
              >
                <p className="text-lg text-gray-300 flex items-center gap-2">
                  Hi, I&apos;m Gabriel Santiago Murillo Barragán
                </p>
              </motion.div>

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
              >
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  AI &amp; Data
                </span>
                <br />
                <span className="text-white">Engineer</span>
              </motion.h1>

              {/* Value proposition */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h2 className="text-2xl md:text-4xl font-bold text-emerald-400">
                  LLM agents that hold up in production
                </h2>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-gray-300 mb-6 max-w-3xl leading-relaxed"
              >
                I build multi-agent systems, the evals and guardrails that keep them honest, and the GCP data
                pipelines underneath. Biomedical engineer with 3 years of medical school.
              </motion.p>

              {/* Badge with Location and Availability */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-4 mb-8 flex-wrap"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-full backdrop-blur-sm relative overflow-hidden">
                    <div className="flex items-center gap-2 z-10 relative">
                      <div className="relative">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                        <motion.div
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.8, 1, 0.8],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="absolute inset-0 bg-green-400 rounded-full blur-sm"
                        />
                      </div>
                      <span className="text-sm text-green-400 font-medium">
                        Open to US Remote &amp; Agent Readiness Sprints
                      </span>
                    </div>

                    <motion.div
                      animate={{
                        x: ['-100%', '200%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/20 to-transparent"
                      style={{ width: '50%' }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-400 flex-wrap">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Bogotá, Colombia (UTC-5)</span>
                  </div>
                  <span className="text-gray-600">•</span>
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <span>English C1 · US Time Zone Overlap</span>
                  </div>
                </div>
              </motion.div>

              {/* CTA Buttons with Magnetic Effects */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center gap-4 mb-8"
              >
                <MagneticButton strength={0.2} range={50}>
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 group blue-button-hover relative transition-all duration-300 hover:scale-105 hover:shadow-blue-500/25 hover:shadow-xl"
                    asChild
                  >
                    <Link href="/projects/clinical-trial-evidence-agent">
                      Read the Case Study
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </MagneticButton>

                <MagneticButton strength={0.2} range={50}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-cyan-500/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 px-8 transition-all duration-300 shadow-sm hover:shadow-cyan-500/20"
                    asChild
                  >
                    <a
                      href="https://clinical-trial-evidence-agent.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Try the Live Demo
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </MagneticButton>
              </motion.div>

              {/* Social Icons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-4 mb-12"
              >
                <motion.a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center rounded-lg shadow-lg group"
                  whileHover={{
                    scale: 1.1,
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Github className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </motion.a>

                <motion.a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center rounded-lg shadow-lg group"
                  whileHover={{
                    scale: 1.1,
                    boxShadow: '0 8px 25px rgba(37, 99, 235, 0.4)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Linkedin className="w-6 h-6 text-white group-hover:text-blue-200 transition-colors" />
                </motion.a>

                <motion.a
                  href={SOCIAL_LINKS.email}
                  aria-label="Email Contact"
                  className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center rounded-lg shadow-lg group"
                  whileHover={{
                    scale: 1.1,
                    boxShadow: '0 8px 25px rgba(16, 185, 129, 0.4)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Mail className="w-6 h-6 text-white group-hover:text-emerald-200 transition-colors" />
                </motion.a>
              </motion.div>

              {/* Positioning Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap items-center gap-6"
              >
                <div>
                  <div className="text-xl font-bold text-white">ADK · MCP</div>
                  <div className="text-xs text-gray-400">Agentic Systems &amp; CI Evals</div>
                </div>
                <div className="w-px h-12 bg-gray-800" />
                <div>
                  <div className="text-xl font-bold text-white">GCP Stack</div>
                  <div className="text-xs text-gray-400">BigQuery · Dataform · Cloud Run</div>
                </div>
                <div className="w-px h-12 bg-gray-800" />
                <div>
                  <div className="text-xl font-bold text-white">UTC-5 · C1</div>
                  <div className="text-xs text-gray-400">US Remote Ready</div>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Profile Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hidden lg:flex justify-center items-center relative"
            >
              <div className="relative w-80 h-80">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-2xl animate-pulse" />

                {/* Profile Circle */}
                <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border-4 border-cyan-500/40 shadow-2xl overflow-hidden">
                  <Image
                    src="/img/profile_photo_new.webp"
                    alt="Gabriel Santiago Murillo Barragán — AI & Data Engineer"
                    fill
                    priority
                    sizes="320px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </EnergyWaves>
  );
});

Hero.displayName = 'Hero';
