'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { ExternalLink, Award, Pause, Play } from 'lucide-react';
import { certifications, getAllCategories } from '@/data/certifications';

export const Certifications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ['All', ...getAllCategories()];
  
  const filteredCertifications = selectedCategory === 'All' 
    ? certifications 
    : certifications.filter(cert => cert.category === selectedCategory);

  // Duplicate certifications for infinite scroll effect
  const displayCertifications = [...filteredCertifications, ...filteredCertifications, ...filteredCertifications];

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || isPaused) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // pixels per frame

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      // Reset position when we've scrolled through one set
      const maxScroll = scrollContainer.scrollWidth / 3;
      if (scrollPosition >= maxScroll) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isPaused, selectedCategory]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Data Science': 'from-blue-500 to-cyan-500',
      'Machine Learning': 'from-purple-500 to-pink-500',
      'Healthcare': 'from-green-500 to-emerald-500',
      'Business': 'from-orange-500 to-red-500',
      'Programming': 'from-yellow-500 to-amber-500',
      'Professional Development': 'from-teal-500 to-blue-500',
    };
    return colors[category] || 'from-gray-500 to-slate-500';
  };

  return (
    <section id="certifications" className="py-20 bg-muted/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Professional Certifications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-2">
            Continuously expanding my technical expertise through industry-recognized certifications
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From foundational Python programming to advanced MLOps deployment, each certification represents 
            a deliberate step in mastering the complete data science and AI engineering stack. I believe in 
            staying current with emerging technologies while deepening expertise in core fundamentals.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:scale-105'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-8 mb-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{certifications.length}</div>
            <div className="text-sm text-muted-foreground">Total Certifications</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{categories.length - 1}</div>
            <div className="text-sm text-muted-foreground">Skill Categories</div>
          </div>
          <div className="w-px h-12 bg-border"></div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">2023-2025</div>
            <div className="text-sm text-muted-foreground">Learning Journey</div>
          </div>
        </motion.div>

        {/* Pause/Play Control */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center mb-6"
        >
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4" />
                <span className="text-sm">Resume Carousel</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" />
                <span className="text-sm">Pause Carousel</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Infinite Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-hidden"
            style={{ 
              scrollBehavior: 'auto',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            <AnimatePresence mode="popLayout">
              {displayCertifications.map((cert, index) => (
                <motion.div
                  key={`${cert.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                  style={{ width: '350px' }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-card border-border overflow-hidden group">
                    {/* Category Badge Strip */}
                    <div className={`h-2 bg-gradient-to-r ${getCategoryColor(cert.category)}`}></div>
                    
                    <CardContent className="p-6">
                      {/* Icon & Authority */}
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getCategoryColor(cert.category)} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                          <i className={`fas ${cert.icon} text-white text-xl`}></i>
                        </div>
                        {cert.featured && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary">
                            <Award className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                      </div>

                      {/* Certificate Name */}
                      <h3 className="font-bold text-lg mb-2 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors">
                        {cert.name}
                      </h3>

                      {/* Authority */}
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {cert.authority}
                      </p>

                      {/* Category Badge */}
                      <Badge variant="outline" className="mb-4">
                        {cert.category}
                      </Badge>

                      {/* Date */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <i className="fas fa-calendar text-xs"></i>
                        <span>{cert.finishedOn || cert.startedOn}</span>
                      </div>

                      {/* View Certificate Link */}
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-sm group/link"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-4 h-4 transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </a>

                      {/* License Number */}
                      {cert.licenseNumber && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-xs text-muted-foreground">
                            ID: <span className="font-mono">{cert.licenseNumber}</span>
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Gradient Overlays */}
          <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-background to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-background to-transparent pointer-events-none"></div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="inline-block p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <i className="fas fa-graduation-cap text-primary-foreground text-xl"></i>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold mb-1">Continuous Learner</h4>
                  <p className="text-sm text-muted-foreground">
                    Currently pursuing advanced MLOps and AI Engineering certifications
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
