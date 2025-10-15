'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { ExternalLink, Github, ChevronRight, FileText } from 'lucide-react';
import Image from 'next/image';
import { useTheme } from '@/hooks';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';
import { getTechIcon, categoryConfig } from '@/utils/techIcons';
import { TechIcon } from './TechIcon';

interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Healthcare' | 'Analytics' | 'ML/AI';
  imageUrl: string;
  techStack: string[];
  metrics: string[];
  githubUrl: string;
  demoUrl?: string;
  reportUrl?: string;
  featured: boolean;
}

export const Projects: React.FC = () => {
  const { isDark } = useTheme();
  const { animationQuality } = usePerformanceDetection();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Healthcare', 'Analytics', 'ML/AI'];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        setProjects(data.projects);
        setFilteredProjects(data.projects);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === selectedCategory));
    }
  }, [selectedCategory, projects]);

  if (loading) {
    return (
      <section id="projects" className={`py-24 ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center">
            <div className={`animate-spin rounded-full h-16 w-16 border-4 border-t-transparent ${
              isDark ? 'border-blue-500' : 'border-blue-600'
            }`} />
            <p className={`mt-6 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Loading amazing projects...
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <TooltipProvider>
      <section id="projects" className={`py-24 ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Featured Projects
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Real-world applications transforming data into actionable insights
            </p>
          </motion.div>

          {/* Enhanced Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center mb-12"
          >
            <div className={`flex flex-wrap gap-3 p-2 rounded-xl ${
              isDark
                ? 'bg-slate-800/80 border-2 border-slate-700/50'
                : 'bg-white border-2 border-gray-200 shadow-lg'
            }`}>
              {categories.map((category) => {
                const config = category !== 'All' ? categoryConfig[category as keyof typeof categoryConfig] : null;
                const isActive = selectedCategory === category;

                return (
                  <Button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg font-semibold transition-all duration-300 ${
                      isActive
                        ? category === 'All'
                          ? isDark
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                          : `bg-gradient-to-r ${config?.gradient} text-white shadow-lg scale-105`
                        : isDark
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {config && <span className="mr-2">{config.icon}</span>}
                    {category}
                  </Button>
                );
              })}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const categoryInfo = categoryConfig[project.category];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: animationQuality === 'high' ? 0.5 : 0.3,
                    delay: animationQuality === 'high' ? index * 0.1 : 0
                  }}
                  viewport={{ once: true }}
                >
                  <Card className={`h-full group transition-all duration-500 overflow-hidden ${
                    isDark
                      ? 'bg-slate-800/90 border-slate-700/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10'
                      : 'bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-400/20'
                  }`}>
                    {/* Project Image with Category Badge */}
                    <div className="relative h-56 overflow-hidden">
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 z-20">
                        <div className={`px-4 py-2 rounded-lg font-bold text-sm shadow-xl flex items-center gap-2 ${
                          isDark ? categoryInfo.darkColor : categoryInfo.lightColor
                        } border-2 backdrop-blur-sm`}>
                          <span className="text-lg">{categoryInfo.icon}</span>
                          {project.category}
                        </div>
                      </div>

                      {/* Featured Badge (if applicable) */}
                      {project.featured && (
                        <div className="absolute top-4 right-4 z-20">
                          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                            isDark
                              ? 'bg-yellow-500/90 text-yellow-900'
                              : 'bg-yellow-400 text-yellow-900'
                          } shadow-lg animate-pulse`}>
                            ⭐ Featured
                          </div>
                        </div>
                      )}

                      {/* Image */}
                      {project.imageUrl && (
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      )}

                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t ${
                        isDark
                          ? 'from-slate-900 via-slate-900/50 to-transparent'
                          : 'from-white/80 via-white/30 to-transparent'
                      } opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />
                    </div>

                    <CardHeader>
                      <CardTitle className={`text-xl line-clamp-2 leading-tight ${
                        isDark ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'
                      } transition-colors duration-300`}>
                        {project.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Description */}
                      <p className={`text-sm line-clamp-3 leading-relaxed ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {project.description}
                      </p>

                      {/* Tech Stack Icons */}
                      <div>
                        <p className={`text-xs font-semibold mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          TECH STACK
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.slice(0, animationQuality === 'low' ? 4 : 6).map((tech) => {
                            const techIcon = getTechIcon(tech);
                            
                            return (
                              <Tooltip key={tech} delayDuration={200}>
                                <TooltipTrigger asChild>
                                  <div className={`p-2 rounded-lg transition-all duration-200 cursor-help ${
                                    isDark
                                      ? 'bg-slate-700/60 hover:bg-slate-700 hover:scale-110'
                                      : 'bg-gray-100 hover:bg-gray-200 hover:scale-110'
                                  }`}>
                                    <TechIcon
                                      src={techIcon.iconUrl}
                                      alt={techIcon.name}
                                      fallbackEmoji={techIcon.emoji}
                                      size={24}
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent
                                  side="top"
                                  className="bg-slate-900 text-white font-semibold px-3 py-2"
                                >
                                  {tech}
                                </TooltipContent>
                              </Tooltip>
                            );
                          })}
                          {project.techStack.length > 6 && (
                            <div className={`p-2 rounded-lg flex items-center justify-center text-xs font-bold ${
                              isDark ? 'bg-slate-700/60 text-gray-400' : 'bg-gray-100 text-gray-600'
                            }`}>
                              +{project.techStack.length - 6}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Metrics */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.metrics.slice(0, 2).map((metric, idx) => (
                            <Badge
                              key={idx}
                              className={`text-xs font-semibold ${
                                isDark
                                  ? 'bg-green-900/40 text-green-400 border-green-700/50'
                                  : 'bg-green-100 text-green-800 border-green-300'
                              } border`}
                            >
                              ✓ {metric}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        {project.githubUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            className={`flex-1 group/btn ${
                              isDark
                                ? 'border-slate-600 hover:bg-slate-700 hover:border-blue-500'
                                : 'border-gray-300 hover:bg-gray-100 hover:border-blue-400'
                            }`}
                            asChild
                          >
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Code
                              <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                            </a>
                          </Button>
                        )}
                        {project.reportUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            className={`flex-1 group/btn ${
                              isDark
                                ? 'border-slate-600 hover:bg-slate-700 hover:border-purple-500'
                                : 'border-gray-300 hover:bg-gray-100 hover:border-purple-400'
                            }`}
                            asChild
                          >
                            <a href={project.reportUrl} target="_blank" rel="noopener noreferrer">
                              <FileText className="w-4 h-4 mr-2" />
                              Report
                              <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                No projects found
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Try selecting a different category
              </p>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <Card className={`p-10 ${
              isDark
                ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/30'
                : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
            }`}>
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                More Projects Coming Soon
              </h3>
              <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Each project will have its dedicated page with detailed case studies, methodologies, and results
              </p>
              <Button
                size="lg"
                className={`bg-gradient-to-r ${isDark ? 'from-blue-600 to-purple-600' : 'from-blue-500 to-purple-500'} hover:shadow-xl transition-all duration-300`}
                asChild
              >
                <a href="https://github.com/GabrielSMurillo" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5 mr-2" />
                  View All on GitHub
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </TooltipProvider>
  );
};
