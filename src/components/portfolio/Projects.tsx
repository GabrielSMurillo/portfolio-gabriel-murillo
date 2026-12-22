'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ExternalLink, Github, Filter, ChevronRight, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { projects as staticProjects } from '@/data/projects';
import { SOCIAL_LINKS } from '@/utils/constants';

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  technologies: string[];
  metrics: string[];
  impact: string;
  link: string;
  demoUrl?: string;
  featured: boolean;
}

const initialProjects: ProjectItem[] = staticProjects.map((project) => ({
  id: project.id,
  title: project.title,
  description: project.description,
  category: project.category,
  image: project.imageUrl,
  technologies: project.techStack,
  metrics: project.metrics,
  impact: project.metrics[0],
  link: project.githubUrl,
  demoUrl: project.demoUrl,
  featured: project.featured,
}));

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [filteredProjects, setFilteredProjects] = useState<ProjectItem[]>(initialProjects);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Agentic AI',
    'Data Engineering',
    'Healthcare AI',
    'Epidemiological Modeling',
    'Web & Systems',
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
          setFilteredProjects(data.projects);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((project) => project.category === selectedCategory));
    }
  }, [selectedCategory, projects]);

  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Public GitHub repositories with verified CI evals, model metrics, reproducible pipelines, and full-stack engineering
          </p>
        </motion.div>

        {/* Live Flagship Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-10"
        >
          <Card className="border-primary/30 bg-gradient-to-r from-primary/5 via-background to-cyan-500/5">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    Flagship Project — Live
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    13/13 CI Agent Evals · 50+ Pytest tests
                  </span>
                </div>
                <h3 className="text-xl font-bold">
                  Clinical Trial Eligibility &amp; Evidence Triage Agent
                </h3>
                <p className="text-sm text-muted-foreground max-w-3xl">
                  Production multi-agent system built with Google ADK 2.x, MCP SDK 2.x, FastAPI, Next.js 15,
                  deployed live on Vercel + GCP Cloud Run — featuring CI-gated Agent Evals in GitHub Actions, LLM FinOps routing and
                  cost caps, and RBAC/PHI/prompt-injection guardrails over public and synthetic data.
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                <div className="flex flex-wrap gap-1.5 md:max-w-xs md:justify-end">
                  {['Google ADK', 'MCP', 'FastAPI', 'Cloud Run', 'CI Agent Evals', 'LLM FinOps'].map(
                    (tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" asChild>
                    <a
                      href="https://clinical-trial-evidence-agent.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href="https://github.com/GabrielSMurillo/clinical-trial-evidence-agent"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Repo
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap justify-center gap-2 p-1 bg-background rounded-lg border">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="rounded-md"
              >
                <Filter className="w-4 h-4 mr-2" />
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col group hover:shadow-xl transition-all duration-300 overflow-hidden">
                {/* Project Image */}
                <div className="relative h-52 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                  <div className="absolute top-4 left-4 z-10 flex gap-2">
                    <Badge className="bg-primary text-primary-foreground">
                      {project.category}
                    </Badge>
                  </div>
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{project.description}</p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Verified Metrics */}
                    <div className="space-y-1.5">
                      {(project.metrics && project.metrics.length > 0
                        ? project.metrics
                        : [project.impact]
                      ).map((metric) => (
                        <div key={metric} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full shrink-0" />
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            {metric}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1 group" asChild>
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View on GitHub
                        <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                      </a>
                    </Button>
                    {project.demoUrl && (
                      <Button size="sm" variant="secondary" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          {project.id === 'portfolio-gabriel-murillo' ? 'Live Site' : 'Live Demo'}
                          <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground mb-4">
              No projects found in {selectedCategory} category.
            </p>
            <Button onClick={() => setSelectedCategory('All')}>View All Projects</Button>
          </motion.div>
        )}

        {/* View More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View More on GitHub
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
