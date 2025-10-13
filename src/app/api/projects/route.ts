import { NextResponse } from 'next/server';
import { projects } from '@/data/projects';

export async function GET() {
  // Transform project data to match the expected format
  const formattedProjects = projects.map((project) => ({
    id: project.id, // Keep original string ID
    title: project.title,
    description: project.description,
    category: project.category === 'ml' ? 'ML/AI' :
              project.category === 'data-analysis' ? 'Analytics' :
              project.category === 'deployment' ? 'ML/AI' : 'Visualization',
    image: project.imageUrl,
    technologies: project.techStack,
    impact: project.metrics[0], // Use first metric as impact
    link: project.githubUrl,
    featured: project.featured
  }));

  return NextResponse.json({ projects: formattedProjects });
}
