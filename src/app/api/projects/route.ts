import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';

export async function GET() {
  // Transform project data to match the expected format
  const formattedProjects = projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.category,
    image: project.imageUrl,
    technologies: project.techStack,
    impact: project.metrics[0],
    link: project.githubUrl,
    featured: project.featured
  }));

  return NextResponse.json({ projects: formattedProjects });
}
