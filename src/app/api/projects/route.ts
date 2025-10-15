import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';

export async function GET() {
  // Return complete project data
  const formattedProjects = projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.category,
    imageUrl: project.imageUrl,
    techStack: project.techStack,
    metrics: project.metrics,
    githubUrl: project.githubUrl,
    reportUrl: project.reportUrl,
    demoUrl: project.demoUrl,
    featured: project.featured
  }));

  return NextResponse.json({ 
    projects: formattedProjects,
    total: formattedProjects.length 
  });
}
