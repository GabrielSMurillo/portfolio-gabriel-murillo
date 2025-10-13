'use client';

import React, { memo, useMemo, useCallback } from 'react';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (id: string) => void;
  className?: string;
}

export const ProjectCard = memo<ProjectCardProps>(({
  project,
  onViewDetails,
  className
}) => {
  const handleViewDetails = useCallback(() => {
    onViewDetails(project.id);
  }, [project.id, onViewDetails]);

  const formattedTechStack = useMemo(() => {
    return project.techStack.slice(0, 3).join(', ') +
           (project.techStack.length > 3 ? '...' : '');
  }, [project.techStack]);

  return (
    <div className={className}>
      {/* Project card content */}
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p><strong>Tech:</strong> {formattedTechStack}</p>
      <button onClick={handleViewDetails}>View Details</button>
    </div>
  );
});

ProjectCard.displayName = 'ProjectCard';

interface SkillBarProps {
  skill: string;
  level: number;
  maxLevel?: number;
}

export const SkillBar = memo<SkillBarProps>(({
  skill,
  level,
  maxLevel = 5
}) => {
  const percentage = useMemo(() => {
    return (level / maxLevel) * 100;
  }, [level, maxLevel]);

  const fillColor = useMemo(() => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  }, [percentage]);

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="font-medium">{skill}</span>
        <span className="text-sm text-muted-foreground">{level}/{maxLevel}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${fillColor} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
});

SkillBar.displayName = 'SkillBar';