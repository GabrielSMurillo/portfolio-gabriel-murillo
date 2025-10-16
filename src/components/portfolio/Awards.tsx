'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { awards } from '@/data/awards';

export const Awards: React.FC = () => {
  const [selectedAward, setSelectedAward] = useState<string | null>(null);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'scholarship':
        return 'from-yellow-500 to-orange-500';
      case 'academic':
        return 'from-purple-500 to-pink-500';
      case 'professional':
        return 'from-blue-500 to-cyan-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'scholarship':
        return 'Scholarship';
      case 'academic':
        return 'Academic Excellence';
      case 'professional':
        return 'Professional Certification';
      default:
        return category;
    }
  };

  return (
    <section id="awards" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Awards & Recognition</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Milestones that shaped my journey from academic excellence to professional innovation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card 
                className={`h-full hover:shadow-2xl transition-all duration-300 cursor-pointer group relative overflow-hidden ${
                  selectedAward === award.id ? 'ring-2 ring-primary shadow-2xl' : ''
                }`}
                onClick={() => setSelectedAward(selectedAward === award.id ? null : award.id)}
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(award.category)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <CardContent className="p-6 relative z-10">
                  {/* Icon Circle */}
                  <motion.div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${getCategoryColor(award.category)} flex items-center justify-center mb-4 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <i className={`fas ${award.icon} text-white text-3xl`} />
                  </motion.div>

                  {/* Category Badge */}
                  <Badge 
                    variant="secondary" 
                    className={`mb-3 bg-gradient-to-r ${getCategoryColor(award.category)} text-white border-0`}
                  >
                    {getCategoryLabel(award.category)}
                  </Badge>

                  {/* Title and Year */}
                  <h3 className="text-2xl font-bold mb-2">{award.title}</h3>
                  <p className="text-primary font-semibold mb-1">{award.organization}</p>
                  <p className="text-muted-foreground text-sm mb-4 flex items-center gap-2">
                    <i className="fas fa-calendar-alt" />
                    {award.year}
                  </p>

                  {/* Short Description */}
                  <p className="text-muted-foreground mb-4">{award.description}</p>

                  {/* Read More Button */}
                  <Button 
                    variant="ghost" 
                    className="w-full group-hover:bg-primary/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAward(selectedAward === award.id ? null : award.id);
                    }}
                  >
                    {selectedAward === award.id ? (
                      <>
                        <i className="fas fa-chevron-up mr-2" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <i className="fas fa-book-open mr-2" />
                        Read the Story
                      </>
                    )}
                  </Button>

                  {/* Expanded Story */}
                  <AnimatePresence>
                    {selectedAward === award.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-border"
                      >
                        <div className="space-y-3 text-muted-foreground leading-relaxed">
                          {award.story.split('\n\n').map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${getCategoryColor(award.category)} opacity-20 blur-2xl`} />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 flex justify-center gap-8 flex-wrap"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">2</div>
            <div className="text-sm text-muted-foreground">National Scholarships</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">Top 5%</div>
            <div className="text-sm text-muted-foreground">National Ranking</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">4+</div>
            <div className="text-sm text-muted-foreground">Professional Certifications</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Awards;
