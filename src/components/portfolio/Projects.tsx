'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { useTheme } from '@/hooks';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';
import { categoryConfig } from '@/utils/techIcons';
import { ProjectCardPro } from './ProjectCardPro';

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
  const [error, setError] = useState<string | null>(null);

  const categories = ['All', 'Healthcare', 'Analytics', 'ML/AI'];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/projects');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.projects && Array.isArray(data.projects)) {
          setProjects(data.projects);
          setFilteredProjects(data.projects);
        } else {
          throw new Error('Invalid data format');
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        setError('Failed to load projects. Please try again later.');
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

  // Loading State
  if (loading) {
    return (
      <section id="projects" className={`py-24 ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className={`animate-spin rounded-full h-16 w-16 border-4 border-t-transparent ${
              isDark ? 'border-blue-500' : 'border-blue-600'
            }`} />
            <p className={`mt-6 text-lg font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Loading amazing projects...
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section id="projects" className={`py-24 ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Oops! Something went wrong
            </h3>
            <p className={`text-lg mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {error}
            </p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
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
          <div className={`flex flex-wrap justify-center gap-3 p-2 rounded-xl ${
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
                          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                          : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                        : `bg-gradient-to-r ${config?.gradient} text-white shadow-lg scale-105`
                      : isDark
                        ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {config && <span className="mr-2">{config.icon}</span>}
                  {category}
                  {isActive && (
                    <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded-full">
                      {category === 'All' ? projects.length : filteredProjects.length}
                    </span>
                  )}
                </Button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <ProjectCardPro
              key={project.id}
              project={project}
              index={index}
              animationQuality={animationQuality}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && !loading && (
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
          className="mt-20"
        >
          <Card className={`p-10 relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/30'
              : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
          }`}>
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-64 h-64 rounded-full ${
                    isDark ? 'bg-blue-500/5' : 'bg-blue-500/10'
                  }`}
                  animate={{
                    x: [0, 50, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${10 + i * 20}%`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <h3 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                More Projects Coming Soon
              </h3>
              <p className={`text-lg mb-6 max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Each project will have its dedicated page with detailed case studies, methodologies, and results
              </p>
              <Button
                size="lg"
                className={`bg-gradient-to-r ${isDark ? 'from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'} text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105`}
                asChild
              >
                <a href="https://github.com/GabrielSMurillo" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5 mr-2" />
                  View All on GitHub
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
