'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Github, ChevronRight, FileText, Play } from 'lucide-react';
import Image from 'next/image';
import { useTheme } from '@/hooks';
import { getTechIcon, categoryConfig } from '@/utils/techIcons';
import { TechIcon } from './TechIcon';

interface ProjectCardProps {
  project: {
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
  };
  index: number;
  animationQuality: 'low' | 'medium' | 'high';
}

export const ProjectCardPro: React.FC<ProjectCardProps> = ({ project, index, animationQuality }) => {
  const { isDark } = useTheme();
  const categoryInfo = categoryConfig[project.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: animationQuality === 'high' ? 0.5 : 0.3,
        delay: animationQuality === 'high' ? index * 0.1 : 0
      }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className={`h-full flex flex-col group transition-all duration-500 overflow-hidden ${
        isDark
          ? 'bg-slate-800/90 border-slate-700/60 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10'
          : 'bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-400/20'
      }`}>
        {/* Project Image with Category Badge */}
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-900">
          {/* Category Badge */}
          <div className="absolute top-4 left-4 z-20">
            <div className={`px-4 py-2 rounded-lg font-bold text-sm shadow-xl flex items-center gap-2 ${
              isDark ? categoryInfo.darkColor : categoryInfo.lightColor
            } border-2 backdrop-blur-sm`}>
              <span className="text-lg">{categoryInfo.icon}</span>
              {project.category}
            </div>
          </div>

          {/* Featured Badge */}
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

        <CardHeader className="pb-3">
          <CardTitle className={`text-xl line-clamp-2 leading-tight ${
            isDark ? 'text-white group-hover:text-blue-400' : 'text-gray-900 group-hover:text-blue-600'
          } transition-colors duration-300`}>
            {project.title}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col space-y-4">
          {/* Description */}
          <p className={`text-sm line-clamp-3 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {project.description}
          </p>

          {/* Tech Stack Icons */}
          <div className="flex-1">
            <p className={`text-xs font-semibold mb-3 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              TECH STACK
            </p>
            <TooltipProvider>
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
                  <div className={`p-2 rounded-lg flex items-center justify-center text-xs font-bold min-w-[40px] ${
                    isDark ? 'bg-slate-700/60 text-gray-400' : 'bg-gray-100 text-gray-600'
                  }`}>
                    +{project.techStack.length - 6}
                  </div>
                )}
              </div>
            </TooltipProvider>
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
            {/* View Details Button - For respiratory classifier */}
            {project.id === 'respiratory-mlops' && (
              <Button
                variant="outline"
                size="sm"
                className={`flex-1 group/btn ${
                  isDark
                    ? 'border-slate-600 hover:bg-slate-700 hover:border-green-500'
                    : 'border-gray-300 hover:bg-gray-100 hover:border-green-400'
                }`}
                asChild
              >
                <a href="/projects/respiratory-classifier">
                  <FileText className="w-4 h-4 mr-2" />
                  Details
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
            )}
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
            {project.demoUrl && (
              <Button
                variant="outline"
                size="sm"
                className={`flex-1 group/btn ${
                  isDark
                    ? 'border-slate-600 hover:bg-slate-700 hover:border-green-500'
                    : 'border-gray-300 hover:bg-gray-100 hover:border-green-400'
                }`}
                asChild
              >
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <Play className="w-4 h-4 mr-2" />
                  Demo
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
