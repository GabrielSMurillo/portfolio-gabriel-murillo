'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SkillsRadar } from '@/components/charts/SkillsRadar';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';
import { useTheme } from '@/hooks';
import { TechCarousel } from './TechCarousel';
import { TechIcon } from './TechIcon';
import { skillGroups } from '@/data/technologies';

// Legacy tech array (kept for reference, not actively used)
const _technologiesLegacy = [
  // Core Data Science & ML
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'R', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg' },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
  { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
  { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
  { name: 'Jupyter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
  
  // Computer Vision & NLP
  { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
  
  // Visualization
  { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
  
  // Cloud & MLOps
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
  { name: 'GCP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
  
  // Databases
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  
  // Web Development
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
  { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
  
  // Tools
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  { name: 'Anaconda', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg' },
];

// Skill groups imported from technologies.ts

export function SkillsImproved() {
  const { isDark } = useTheme();
  const [showAllSkills, setShowAllSkills] = useState(false);
  
  // Use performance detection
  const { animationQuality } = usePerformanceDetection();


  return (
    <section id="skills" className={`py-24 overflow-hidden ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-blue-50/30 to-white'}`}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Technical Skills
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
            Complete mastery of the Data Science and Machine Learning ecosystem
          </p>
        </motion.div>

        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card className={`p-10 mb-16 shadow-2xl backdrop-blur-sm relative overflow-hidden ${
            isDark 
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/50'
              : 'bg-gradient-to-br from-white to-blue-50/30 border-blue-200 shadow-blue-500/10'
          }`}>
            <div className="text-center mb-8">
              <h3 className={`text-3xl md:text-4xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Skill Profile Radar
              </h3>
              <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Comprehensive technical competency across 10 domains
              </p>
            </div>
            <SkillsRadar />
          </Card>
        </motion.div>

        {/* Tech Carousel - Infinite Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className={`text-3xl md:text-4xl font-bold text-center mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Technologies & Tools
          </h3>
          <p className={`text-center text-lg mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            50+ cutting-edge technologies in the data science ecosystem
          </p>
          <p className={`text-center text-sm mb-10 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            💡 Hover to pause • ∞ Seamless infinite scroll
          </p>
          
          <TechCarousel />
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Skill Categories
          </h3>
          <p className={`text-center text-lg max-w-2xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Comprehensive expertise across the data science ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.slice(0, showAllSkills ? skillGroups.length : 6).map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.05 }}
            >
              <Card className={`p-7 backdrop-blur-sm transition-all duration-300 group h-full shadow-lg hover:shadow-xl ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700/60 hover:border-blue-500/50'
                  : 'bg-white border-2 border-gray-200 hover:border-blue-400 hover:shadow-blue-300/30'
              }`}>
                <div className="flex items-center mb-6">
                  {animationQuality === 'high' ? (
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mr-4 shadow-lg',
                        group.gradient
                      )}
                    >
                      <span className="text-2xl">{group.icon}</span>
                    </motion.div>
                  ) : (
                    <div
                      className={cn(
                        'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mr-4 shadow-lg',
                        group.gradient
                      )}
                    >
                      <span className="text-2xl">{group.icon}</span>
                    </div>
                  )}
                  <h4 className={`text-lg font-bold transition-colors duration-200 ${
                    isDark 
                      ? 'text-white group-hover:text-blue-400'
                      : 'text-gray-900 group-hover:text-blue-600'
                  }`}>
                    {group.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, skillIndex) => {
                    // Performance-based rendering
                    if (animationQuality === 'low') {
                      return (
                        <div
                          key={skill.name}
                          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 cursor-default ${
                            isDark
                              ? 'bg-slate-700/80 text-gray-200 hover:bg-slate-700'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          {skill.name}
                        </div>
                      );
                    }

                    const hoverAnimation = animationQuality === 'high' 
                      ? { scale: 1.05, y: -2 }
                      : { scale: 1.03 };

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          delay: animationQuality === 'high' ? skillIndex * 0.03 : 0,
                          duration: 0.2
                        }}
                        whileHover={hoverAnimation}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-default flex items-center gap-2.5 shadow-md hover:shadow-lg ${
                          isDark
                            ? `${skill.color} ${skill.textColor} border border-white/10`
                            : 'bg-white text-gray-800 border-2 border-gray-200 hover:border-blue-300 hover:shadow-blue-200/50'
                        }`}
                      >
                        <TechIcon 
                          src={skill.iconUrl}
                          alt={skill.name}
                          fallbackEmoji={skill.emoji}
                          size={20}
                          className="flex-shrink-0"
                        />
                        <span className="font-bold">{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Toggle Button */}
        {skillGroups.length > 6 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAllSkills(!showAllSkills)}
              className="group border-blue-500/50 hover:border-blue-500 hover:bg-blue-500/10"
            >
              {showAllSkills ? (
                <>
                  <ChevronUp className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Show Less
                </>
              ) : (
                <>
                  <ChevronDown className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Show More ({skillGroups.length - 6} more categories)
                </>
              )}
            </Button>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20"
        >
          <Card className={`p-12 shadow-2xl relative overflow-hidden ${
            isDark
              ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/30'
              : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-300'
          }`}>
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-2 h-2 rounded-full ${
                    isDark ? 'bg-blue-400/20' : 'bg-blue-400/30'
                  }`}
                  animate={{
                    x: [0, 100, 0],
                    y: [0, -100, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${30 + i * 10}%`,
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col items-center justify-center relative z-10">
              <div className="flex items-center mb-6">
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 10, 0],
                    scale: [1, 1.1, 1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                >
                  <Sparkles className={`w-14 h-14 mr-4 ${
                    isDark ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                </motion.div>
                <h3 className={`text-4xl font-bold ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Continuous Learning
                </h3>
              </div>
              <p className={`text-lg md:text-xl max-w-4xl mx-auto leading-relaxed text-center ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Always exploring new technologies and methodologies to stay current with the latest trends in AI and Data Science.
                <br />
                <span className={`text-base mt-2 block ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  50+ technologies mastered • 10+ specialized domains • Infinite curiosity
                </span>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
