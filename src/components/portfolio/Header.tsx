'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Menu, X, Mail, Github, Linkedin } from 'lucide-react';
import { useTheme, useScroll, useSmoothScroll, usePerformanceMonitoring } from '@/hooks';
import { NAVIGATION_ITEMS, SOCIAL_LINKS } from '@/utils';

const Header: React.FC = React.memo(() => {
  const { toggleTheme, isDark } = useTheme();
  const { isScrolled } = useScroll(20);
  const { scrollToSection } = useSmoothScroll();
  const { shouldUseReducedAnimations } = usePerformanceMonitoring();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={shouldUseReducedAnimations() ? {} : { y: -100 }}
      animate={shouldUseReducedAnimations() ? {} : { y: 0 }}
      transition={shouldUseReducedAnimations() ? {} : { duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 gpu-accelerated smooth-gpu-transition ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            aria-label="Home - Gabriel Murillo"
            className="flex items-center gap-2 group gpu-accelerated"
            whileHover={shouldUseReducedAnimations() ? {} : { scale: 1.02 }}
          >
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Gabriel Murillo
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium relative group"
                aria-label={`Navigate to ${item.label} section`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hidden md:flex"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-cyan-500/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300 shadow-sm hover:shadow-cyan-500/20"
                asChild
              >
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gabriel Murillo on GitHub"
                >
                  <Github className="h-3.5 w-3.5 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold shadow-lg shadow-green-500/25 animate-pulse-glow relative"
                asChild
              >
                <a href="#contact" aria-label="Contact Gabriel Murillo" className="flex items-center">
                  <Mail className="h-3.5 w-3.5 mr-2 relative z-10" />
                  <span className="relative z-10">Contact Me</span>
                </a>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={`${isMobileMenuOpen ? 'Close' : 'Open'} mobile menu`}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={shouldUseReducedAnimations() ? {} : { opacity: 0, y: -20 }}
              animate={shouldUseReducedAnimations() ? {} : { opacity: 1, y: 0 }}
              exit={shouldUseReducedAnimations() ? {} : { opacity: 0, y: -20 }}
              transition={shouldUseReducedAnimations() ? {} : { duration: 0.3 }}
              className="md:hidden mt-4 p-4 bg-background border rounded-lg gpu-accelerated"
            >
              <nav className="flex flex-col gap-4">
                {NAVIGATION_ITEMS.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
                    aria-label={`Navigate to ${item.label} section`}
                  >
                    {item.label}
                  </button>
                ))}

                <div className="flex flex-col gap-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-cyan-500/50 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 transition-all duration-300 shadow-sm hover:shadow-cyan-500/20"
                    asChild
                  >
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Gabriel Murillo on GitHub"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      GitHub Profile
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold shadow-lg shadow-green-500/25 animate-pulse-glow relative w-full"
                    asChild
                  >
                    <a
                      href="#contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label="Contact Gabriel Murillo"
                      className="flex items-center justify-center"
                    >
                      <Mail className="h-4 w-4 mr-2 relative z-10" />
                      <span className="relative z-10">Contact Me</span>
                    </a>
                  </Button>
                </div>

                <div className="flex gap-4 pt-4 border-t">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                  >
                    {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  </Button>
                  <Button variant="ghost" size="icon" asChild>
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon" asChild>
                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
});

Header.displayName = 'Header';

export default Header;