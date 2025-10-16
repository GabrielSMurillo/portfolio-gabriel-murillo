'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { getAllTimelineItems } from '@/data/experience';

export const Timeline: React.FC = () => {
  const timeline = getAllTimelineItems();

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'from-blue-500 to-cyan-500';
      case 'education':
        return 'from-purple-500 to-pink-500';
      case 'complementary':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'work':
        return 'Work Experience';
      case 'education':
        return 'Education';
      case 'complementary':
        return 'Complementary Training';
      default:
        return type;
    }
  };

  return (
    <section id="timeline" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Professional Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A deliberate trajectory from biomedical engineering to data science, bridging healthcare and technology
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

          {timeline.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-12 ${
                index % 2 === 0 
                  ? 'md:pr-1/2 md:text-right' 
                  : 'md:pl-1/2 md:ml-auto md:text-left'
              }`}
            >
              {/* Timeline Node */}
              <div className={`absolute left-6 md:left-1/2 top-0 w-5 h-5 rounded-full border-4 border-background z-10 transform -translate-x-1/2 bg-gradient-to-br ${getTypeColor(item.type)}`}>
                <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-primary" />
              </div>

              {/* Timeline Icon */}
              <div className={`absolute left-0 md:left-1/2 top-0 w-16 h-16 rounded-full bg-gradient-to-br ${getTypeColor(item.type)} flex items-center justify-center transform md:-translate-x-1/2 shadow-lg`}>
                <i className={`fas ${item.icon} text-white text-xl`} />
              </div>

              {/* Content Card */}
              <div className={`ml-20 md:ml-0 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
                  <CardContent className="p-6">
                    {/* Type Badge */}
                    <Badge 
                      variant="secondary" 
                      className={`mb-3 bg-gradient-to-r ${getTypeColor(item.type)} text-white border-0`}
                    >
                      {getTypeLabel(item.type)}
                    </Badge>

                    {/* Header */}
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-primary font-semibold mb-1">{item.organization}</p>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <i className="fas fa-calendar-alt" />
                        {item.startDate} - {item.current ? 'Present' : item.endDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <i className="fas fa-map-marker-alt" />
                        {item.location}
                      </span>
                    </div>

                    {/* Description */}
                    <div className="space-y-2 text-muted-foreground">
                      {item.description.map((desc, idx) => (
                        <p key={idx}>{desc}</p>
                      ))}
                    </div>

                    {/* Highlights */}
                    {item.highlights && item.highlights.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements:</h4>
                        <ul className="space-y-2">
                          {item.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <i className="fas fa-check-circle text-primary mt-1 flex-shrink-0" />
                              <span dangerouslySetInnerHTML={{ __html: highlight }} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Category Tag */}
                    {item.category && (
                      <div className="mt-4">
                        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-muted">
                          {item.category}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
