'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Download, ArrowDown, MapPin, Globe, Github, Linkedin, Mail } from 'lucide-react';
import {
  FloatingParticles,
  TwinklingStars,
  EnergyWaves,
  DataFlowAnimation,
  NeuralNetworkGrid,
  GradientOrbs,
  CodeMatrixRain
} from '../animations';
import Typewriter from '../animations/Typewriter';
import { MagneticButton } from '../animations/MagneticEffects';
import { useTheme } from '@/hooks';
import Image from 'next/image';

export const Hero: React.FC = React.memo(() => {
  const { isDark } = useTheme();
  const roleTexts = React.useMemo(() => [
    'Data Scientist',
    'Data Analyst',
    'BI Specialist',
    'AI Specialist'
  ], []);

  return (
    <EnergyWaves>
      <section className={`min-h-screen pt-24 pb-16 flex items-center justify-center relative overflow-hidden ${
        isDark 
          ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950' 
          : 'bg-gradient-to-br from-blue-50 via-white to-cyan-50'
      }`}>
        {/* Background Animations - Different for light/dark mode */}
        {isDark ? (
          <>
            <FloatingParticles className="opacity-20" />
            <TwinklingStars />
            <div className="absolute inset-0 opacity-50">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
            </div>
          </>
        ) : (
          <>
            <DataFlowAnimation className="opacity-60" />
            <NeuralNetworkGrid className="opacity-40" />
            <GradientOrbs />
            <CodeMatrixRain />
          </>
        )}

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
                <p className={`text-lg flex items-center gap-2 ${
                  isDark ? 'text-muted-foreground' : 'text-gray-600'
                }`}>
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
              <span className={`bg-gradient-to-r ${
                isDark 
                  ? 'from-cyan-400 via-blue-500 to-cyan-400' 
                  : 'from-blue-600 via-cyan-600 to-blue-600'
              } bg-clip-text text-transparent`}>
                Biomedical
              </span>
              <br />
              <span className={`bg-gradient-to-r ${
                isDark 
                  ? 'from-cyan-400 via-blue-500 to-cyan-400' 
                  : 'from-blue-600 via-cyan-600 to-blue-600'
              } bg-clip-text text-transparent`}>
                Engineer
              </span>
              <br />
              <span className={isDark ? 'text-white' : 'text-gray-900'}>turned</span>
            </motion.h1>

            {/* Animated Text with Optimized Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <h2 className={`text-3xl md:text-5xl lg:text-6xl font-bold ${
                isDark ? 'text-emerald-400' : 'text-emerald-600'
              }`}>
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
              className={`text-lg md:text-xl mb-6 max-w-3xl leading-relaxed ${
                isDark ? 'text-gray-400' : 'text-gray-700'
              }`}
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
                <div className={`flex items-center gap-2 px-4 py-2 ${
                  isDark 
                    ? 'bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-500/30' 
                    : 'bg-gradient-to-r from-green-100 to-emerald-100 border-green-400/50'
                } border rounded-full backdrop-blur-sm relative overflow-hidden`}>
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
                    <span className={`text-sm font-medium ${
                      isDark ? 'text-green-400' : 'text-green-700'
                    }`}>Available for Work</span>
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
                    className={`absolute inset-0 bg-gradient-to-r from-transparent ${
                      isDark ? 'via-green-400/20' : 'via-green-500/30'
                    } to-transparent`}
                    style={{ width: '50%' }}
                  />
                </div>
              </div>

              <div className={`flex items-center gap-3 text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Bogotá, Colombia</span>
                </div>
                <span className={isDark ? 'text-gray-600' : 'text-gray-400'}>•</span>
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
                  className={`px-8 transition-all duration-300 shadow-sm ${
                    isDark 
                      ? 'border-cyan-500/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-cyan-500/20'
                      : 'border-blue-500/50 text-blue-600 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:shadow-blue-500/20'
                  }`}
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
                className={`w-12 h-12 flex items-center justify-center rounded-lg shadow-lg group ${
                  isDark 
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
                    : 'bg-gradient-to-br from-gray-100 to-gray-200'
                }`}
                whileHover={{
                  scale: 1.1,
                  boxShadow: isDark ? "0 8px 25px rgba(0, 0, 0, 0.3)" : "0 8px 25px rgba(0, 0, 0, 0.15)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Github className={`w-6 h-6 transition-colors ${
                  isDark 
                    ? 'text-gray-300 group-hover:text-white' 
                    : 'text-gray-700 group-hover:text-gray-900'
                }`} />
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
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>4+</div>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Years Experience</div>
              </div>
              <div className={`w-px h-12 ${isDark ? 'bg-gray-800' : 'bg-gray-300'}`} />
              <div>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>15+</div>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>Projects</div>
              </div>
              <div className={`w-px h-12 ${isDark ? 'bg-gray-800' : 'bg-gray-300'}`} />
              <div>
                <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>40%</div>
                <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>KPI Improvement</div>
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
            <div className="relative w-80 h-80 group">
              {/* Glow Effect */}
              <div className={`absolute inset-0 rounded-full blur-2xl ${
                isDark 
                  ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 animate-pulse' 
                  : 'bg-gradient-to-br from-blue-400/30 to-cyan-400/30 group-hover:from-blue-500/40 group-hover:to-cyan-500/40 transition-all duration-500'
              }`} />
              
              {/* Profile Circle with Image */}
              <motion.div 
                className={`relative w-full h-full rounded-full flex items-center justify-center border-4 shadow-2xl overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-gray-700/50' 
                    : 'bg-gradient-to-br from-white to-blue-50 border-blue-200/50'
                }`}
                whileHover={{ 
                  scale: 1.05,
                  rotate: 2,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Profile Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src="/img/profile_photo_new.webp"
                    alt="Gabriel Murillo - Data Scientist"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                    onError={(e) => {
                      // Fallback to old profile photo if new one doesn't exist
                      e.currentTarget.src = '/img/profile_photo.webp';
                    }}
                  />
                  
                  {/* Subtle overlay on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    isDark 
                      ? 'bg-gradient-to-t from-blue-600/20 via-transparent to-transparent' 
                      : 'bg-gradient-to-t from-blue-400/10 via-transparent to-transparent'
                  }`} />
                </div>

                {/* Animated border on hover */}
                <motion.div
                  className={`absolute inset-0 rounded-full border-2 opacity-0 group-hover:opacity-100 ${
                    isDark ? 'border-cyan-400/50' : 'border-blue-500/50'
                  }`}
                  initial={{ scale: 1 }}
                  whileHover={{
                    scale: [1, 1.05, 1],
                    transition: { duration: 1, repeat: Infinity }
                  }}
                />
              </motion.div>

              {/* Floating particles around image on hover */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-2 h-2 rounded-full ${
                      isDark ? 'bg-cyan-400/60' : 'bg-blue-500/60'
                    }`}
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [-10, 10, -10],
                      x: [-5, 5, -5],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 2 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mobile Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:hidden flex justify-center items-center relative mb-8 order-first"
          >
            <div className="relative w-64 h-64 group">
              {/* Glow Effect */}
              <div className={`absolute inset-0 rounded-full blur-2xl ${
                isDark 
                  ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 animate-pulse' 
                  : 'bg-gradient-to-br from-blue-400/30 to-cyan-400/30'
              }`} />
              
              {/* Profile Circle with Image */}
              <div 
                className={`relative w-full h-full rounded-full flex items-center justify-center border-4 shadow-2xl overflow-hidden ${
                  isDark 
                    ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-gray-700/50' 
                    : 'bg-gradient-to-br from-white to-blue-50 border-blue-200/50'
                }`}
              >
                {/* Profile Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src="/img/profile_photo_new.webp"
                    alt="Gabriel Murillo - Data Scientist"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 256px, 400px"
                    onError={(e) => {
                      // Fallback to old profile photo if new one doesn't exist
                      e.currentTarget.src = '/img/profile_photo.webp';
                    }}
                  />
                </div>
              </div>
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
            <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>explore_data()</span>
            <div className={`w-6 h-10 border-2 rounded-full flex justify-center p-1 ${
              isDark ? 'border-gray-700' : 'border-gray-400'
            }`}>
              <div className={`w-1 h-3 rounded-full ${isDark ? 'bg-blue-500' : 'bg-blue-600'}`} />
            </div>
          </motion.div>
        </motion.div>
      </section>
    </EnergyWaves>
  );
});

Hero.displayName = 'Hero';
