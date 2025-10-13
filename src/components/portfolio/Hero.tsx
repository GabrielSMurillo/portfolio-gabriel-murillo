'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Download, ArrowDown, MapPin, Globe, Github, Linkedin, Mail } from 'lucide-react';
import {
  FloatingParticles,
  TwinklingStars,
  EnergyWaves
} from '../animations';
import Typewriter from '../animations/Typewriter';
import { MagneticButton } from '../animations/MagneticEffects';

export const Hero: React.FC = React.memo(() => {
  const roleTexts = React.useMemo(() => [
    'Data Scientist',
    'Data Analyst',
    'BI Specialist',
    'AI Specialist'
  ], []);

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
                <p className="text-lg text-muted-foreground flex items-center gap-2">
                  Hi, I&apos;m Gabriel Murillo 👋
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
                Biomedical
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Engineer
              </span>
              <br />
              <span className="text-white">turned</span>
            </motion.h1>

            {/* Animated Text with Optimized Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white dark:text-emerald-400">
                <Typewriter
                  texts={roleTexts}
                  delayBetweenTexts={3000}
                  className="inline-block"
                />
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-400 mb-6 max-w-3xl leading-relaxed"
            >
              I build machine learning models and data solutions that solve real-world problems in healthcare and operations.
            </motion.p>

  
            {/* Badge with Location and Processing Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 mb-8 flex-wrap"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-full backdrop-blur-sm relative overflow-hidden">
                  {/* Available Status Animation */}
                  <div className="flex items-center gap-2 z-10 relative">
                    <div className="relative">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <motion.div
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.8, 1, 0.8]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 bg-green-400 rounded-full blur-sm"
                      />
                    </div>
                    <span className="text-sm text-green-400 font-medium">Available for Work</span>
                  </div>

                  {/* Subtle scanning effect */}
                  <motion.div
                    animate={{
                      x: ['-100%', '200%']
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/20 to-transparent"
                    style={{ width: '50%' }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Bogotá, Colombia</span>
                </div>
                <span className="text-gray-600">•</span>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span>Remote LATAM/Global</span>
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
                  <a href="#projects" aria-label="View my portfolio projects">
                    View My Work
                    <ArrowDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                  </a>
                </Button>
              </MagneticButton>

              <MagneticButton strength={0.2} range={50}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-cyan-500/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 px-8 transition-all duration-300 shadow-sm hover:shadow-cyan-500/20"
                  asChild
                >
                  <a href="/docs/cv-gabriel-murillo.pdf" download aria-label="Download Gabriel Murillo's CV">
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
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
                href="https://github.com/gabrielmurillo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center rounded-lg shadow-lg group"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.3)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Github className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/gabrielmurillo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center rounded-lg shadow-lg group"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 8px 25px rgba(37, 99, 235, 0.4)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Linkedin className="w-6 h-6 text-white group-hover:text-blue-200 transition-colors" />
              </motion.a>

              <motion.a
                href="mailto:gabriel@example.com"
                aria-label="Email Contact"
                className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center rounded-lg shadow-lg group"
                whileHover={{
                  scale: 1.1,
                  boxShadow: "0 8px 25px rgba(16, 185, 129, 0.4)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Mail className="w-6 h-6 text-white group-hover:text-emerald-200 transition-colors" />
              </motion.a>

              </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-6"
            >
              <div>
                <div className="text-2xl font-bold text-white">4+</div>
                <div className="text-xs text-gray-500">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-gray-800" />
              <div>
                <div className="text-2xl font-bold text-white">15+</div>
                <div className="text-xs text-gray-500">Projects</div>
              </div>
              <div className="w-px h-12 bg-gray-800" />
              <div>
                <div className="text-2xl font-bold text-white">40%</div>
                <div className="text-xs text-gray-500">KPI Improvement</div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Profile Image */}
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
              <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full flex items-center justify-center border-4 border-gray-700/50 shadow-2xl overflow-hidden">
                {/* User Icon Placeholder */}
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                  <svg className="w-20 h-20 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                
                {/* GM Label */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white opacity-20">GM</div>
                    <div className="text-sm text-gray-500 opacity-60 mt-2">Gabriel Murillo</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge - AI */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-xl"
              >
                <span className="text-2xl">🧠</span>
              </motion.div>

              {/* Floating Badge - Data */}
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 w-14 h-14 bg-cyan-600 rounded-xl flex items-center justify-center shadow-xl"
              >
                <span className="text-2xl">📊</span>
              </motion.div>
            </div>
          </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-gray-500">explore_data()</span>
            <div className="w-6 h-10 border-2 border-gray-700 rounded-full flex justify-center p-1">
              <div className="w-1 h-3 bg-blue-500 rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </section>
    </EnergyWaves>
  );
});

Hero.displayName = 'Hero';
