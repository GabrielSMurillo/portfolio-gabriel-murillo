import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';

export async function GET() {
  const formattedProjects = projects.map((project) => ({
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

  return NextResponse.json({ projects: formattedProjects });
}
