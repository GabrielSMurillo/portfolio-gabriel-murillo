'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useProjectsFilter } from '@/hooks';
import type { FilterableProject } from '@/hooks/useProjectsFilter';
import { PROJECT_CATEGORIES } from '@/utils';

interface ProjectsFilterProps {
  projects: FilterableProject[];
  onFilterChange?: (filteredProjects: FilterableProject[]) => void;
}

export const ProjectsFilter: React.FC<ProjectsFilterProps> = ({
  projects,
  onFilterChange
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const {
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
  } = useProjectsFilter({ projects });

  React.useEffect(() => {
    onFilterChange?.(filteredProjects);
  }, [filteredProjects, onFilterChange]);

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <input
          type="text"
          placeholder="Search projects..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                {[selectedCategory, selectedTech].filter(Boolean).length}
              </Badge>
            )}
          </Button>
        </div>

        <div className="text-sm text-muted-foreground">
          {filterCount} {filterCount === 1 ? 'project' : 'projects'} found
        </div>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border rounded-lg p-4 bg-muted/20 space-y-4"
          >
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === '' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory('')}
                >
                  All
                </Button>
                {PROJECT_CATEGORIES.map((category) => (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category.value)}
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Technology Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Technology</label>
              <div className="max-h-32 overflow-y-auto">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedTech === '' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTech('')}
                  >
                    All
                  </Button>
                  {allTechnologies.map((tech) => (
                    <Button
                      key={tech}
                      variant={selectedTech === tech ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTech(tech)}
                    >
                      {tech}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 pt-2 border-t">
                <span className="text-sm text-muted-foreground self-center">Active filters:</span>
                {selectedCategory && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {PROJECT_CATEGORIES.find(c => c.value === selectedCategory)?.label}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory('')} />
                  </Badge>
                )}
                {selectedTech && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {selectedTech}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedTech('')} />
                  </Badge>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};