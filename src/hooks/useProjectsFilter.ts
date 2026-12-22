'use client';

import { useState, useMemo } from 'react';

export interface FilterableProject {
  title?: string;
  description?: string;
  category?: string;
  technologies?: string[];
}

interface UseProjectsFilterProps {
  projects: FilterableProject[];
}

export const useProjectsFilter = ({ projects }: UseProjectsFilterProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTech, setSelectedTech] = useState('');

  // Extract all unique technologies from projects
  const allTechnologies = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach(project => {
      if (project.technologies && Array.isArray(project.technologies)) {
        project.technologies.forEach((tech: string) => techs.add(tech));
      }
    });
    return Array.from(techs).sort();
  }, [projects]);

  // Filter projects based on search term, category, and technology
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = !searchTerm ||
        project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies?.some((tech: string) =>
          tech.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesCategory = !selectedCategory || project.category === selectedCategory;
      const matchesTech = !selectedTech ||
        project.technologies?.includes(selectedTech);

      return matchesSearch && matchesCategory && matchesTech;
    });
  }, [projects, searchTerm, selectedCategory, selectedTech]);

  const hasActiveFilters = searchTerm || selectedCategory || selectedTech;
  const filterCount = filteredProjects.length;

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedTech('');
  };

  return {
    searchTerm,
    selectedCategory,
    selectedTech,
    filteredProjects,
    allTechnologies,
    hasActiveFilters,
    filterCount,
    setSearchTerm,
    setSelectedCategory,
    setSelectedTech,
    clearFilters,
  };
};