'use client';

import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SkillsRadar } from '@/components/charts/SkillsRadar';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { usePerformanceDetection } from '@/hooks/usePerformanceDetection';
import { useTheme } from '@/hooks';

// Optimized tech stack with reliable CDN URLs
const technologies = [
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

// Skill categories with gradients
const skillGroups = [
  {
    title: 'Machine Learning & AI',
    icon: '🤖',
    gradient: 'from-purple-500 to-pink-500',
    skills: ['Scikit-learn', 'XGBoost', 'LightGBM', 'Random Forest', 'SVM', 'Neural Networks']
  },
  {
    title: 'Deep Learning',
    icon: '🧠',
    gradient: 'from-orange-500 to-red-500',
    skills: ['TensorFlow', 'PyTorch', 'Keras', 'Transformers', 'CNN', 'RNN']
  },
  {
    title: 'Natural Language Processing',
    icon: '💬',
    gradient: 'from-green-500 to-teal-500',
    skills: ['BERT', 'GPT Models', 'spaCy', 'NLTK', 'Word2Vec', 'Sentiment Analysis']
  },
  {
    title: 'Computer Vision',
    icon: '👁️',
    gradient: 'from-blue-500 to-indigo-500',
    skills: ['OpenCV', 'Image Classification', 'Object Detection', 'Segmentation', 'Face Recognition', 'YOLO']
  },
  {
    title: 'Statistical Analysis',
    icon: '📈',
    gradient: 'from-indigo-500 to-purple-500',
    skills: ['R', 'SPSS', 'Excel', 'Hypothesis Testing', 'Regression', 'Time Series']
  },
  {
    title: 'Data Engineering',
    icon: '🔧',
    gradient: 'from-blue-500 to-cyan-500',
    skills: ['Pandas', 'NumPy', 'Apache Spark', 'Airflow', 'ETL', 'Data Pipelines']
  },
  {
    title: 'Data Visualization',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    skills: ['Matplotlib', 'Seaborn', 'Plotly', 'Tableau', 'Power BI', 'D3.js']
  },
  {
    title: 'MLOps & Deployment',
    icon: '🚀',
    gradient: 'from-pink-500 to-rose-500',
    skills: ['Docker', 'Kubernetes', 'FastAPI', 'MLflow', 'CI/CD', 'Model Serving']
  },
  {
    title: 'Cloud Platforms',
    icon: '☁️',
    gradient: 'from-cyan-500 to-blue-500',
    skills: ['AWS', 'Azure', 'GCP', 'S3', 'Lambda', 'Cloud Functions']
  }
];

export function SkillsImproved() {
  const { isDark } = useTheme();
  const controls = useAnimation();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentX, setCurrentX] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Use performance detection
  const { shouldReduceMotion, animationQuality } = usePerformanceDetection();

  // Optimize carousel based on performance
  const carouselDuration = animationQuality === 'high' ? 60 : animationQuality === 'medium' ? 40 : 30;
  const displayedTechs = animationQuality === 'high' ? technologies : technologies.slice(0, 20);

  // Carousel animation with performance optimization
  useEffect(() => {
    if (shouldReduceMotion) return;

    const totalWidth = -displayedTechs.length * 160;
    const duration = carouselDuration;

    const animate = async () => {
      if (!isPaused) {
        await controls.start({
          x: [currentX, totalWidth],
          transition: {
            duration: ((totalWidth - currentX) / totalWidth) * duration,
            ease: 'linear',
            repeat: 0,
          },
        });
        
        setCurrentX(0);
        controls.set({ x: 0 });
      }
    };

    animate();

    return () => {
      controls.stop();
    };
  }, [controls, isPaused, currentX, shouldReduceMotion, displayedTechs.length, carouselDuration]);

  const handleMouseEnter = useCallback(() => {
    if (shouldReduceMotion) return;
    
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    
    setIsPaused(true);
    const element = carouselRef.current;
    if (element) {
      const transform = window.getComputedStyle(element).transform;
      if (transform !== 'none') {
        const matrix = new DOMMatrix(transform);
        setCurrentX(matrix.m41);
      }
    }
    controls.stop();
  }, [controls, shouldReduceMotion]);

  const handleMouseLeave = useCallback(() => {
    if (shouldReduceMotion) return;
    
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 1500);
  }, [shouldReduceMotion]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="skills" className={`py-24 overflow-hidden ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-blue-50/30 to-white'}`}>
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
          <Card className={`p-8 mb-16 shadow-2xl backdrop-blur-sm ${
            isDark 
              ? 'bg-slate-800/50 border-slate-700/50'
              : 'bg-white/90 border-blue-200 shadow-blue-500/10'
          }`}>
            <div className="text-center mb-6">
              <h3 className={`text-2xl md:text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Skill Profile
              </h3>
              <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
                Comprehensive technical competency assessment
              </p>
            </div>
            <SkillsRadar />
          </Card>
        </motion.div>

        {/* Tech Carousel */}
        {!shouldReduceMotion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16 relative"
          >
            <h3 className={`text-2xl md:text-3xl font-bold text-center mb-10 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Technologies & Tools
            </h3>
            
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
            
            <div className="overflow-hidden py-8">
              <motion.div
                ref={carouselRef}
                animate={controls}
                className="flex space-x-8"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {[...displayedTechs, ...displayedTechs, ...displayedTechs].map((tech, index) => (
                  <motion.div
                    key={`${tech.name}-${index}`}
                    whileHover={animationQuality !== 'low' ? { scale: 1.15, y: -8 } : {}}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex-shrink-0 w-36 h-36 rounded-2xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group p-4 shadow-lg"
                    style={{ willChange: animationQuality === 'high' ? 'transform' : 'auto' }}
                  >
                    <div className="relative w-16 h-16 mb-3">
                      <Image 
                        src={tech.icon} 
                        alt={tech.name}
                        width={64}
                        height={64}
                        className="object-contain drop-shadow-lg"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-blue-400 transition-colors text-center leading-tight">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Technical Categories
          </h3>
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
              <Card className={`p-6 backdrop-blur-sm transition-all duration-300 group h-full shadow-lg ${
                isDark
                  ? 'bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50'
                  : 'bg-white border-blue-200 hover:border-blue-400 hover:shadow-blue-500/20'
              }`}>
                <div className="flex items-center mb-6">
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mr-3 shadow-lg',
                      group.gradient
                    )}
                  >
                    <span className="text-2xl">{group.icon}</span>
                  </div>
                  <h4 className={`text-lg font-bold transition-colors ${
                    isDark 
                      ? 'text-white group-hover:text-blue-400'
                      : 'text-gray-900 group-hover:text-blue-600'
                  }`}>
                    {group.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.05 }}
                      whileHover={animationQuality !== 'low' ? { scale: 1.05, y: -2 } : {}}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 cursor-default ${
                        isDark
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-700 hover:text-blue-400'
                          : 'bg-blue-50 text-gray-700 hover:bg-blue-100 hover:text-blue-700'
                      }`}
                    >
                      {skill}
                    </motion.div>
                  ))}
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
          className="mt-16"
        >
          <Card className="p-10 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/30 shadow-2xl">
            <div className="flex items-center justify-center mb-6">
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
                <Sparkles className="w-12 h-12 text-blue-400 mr-4" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white">
                Continuous Learning
              </h3>
            </div>
            <p className="text-gray-300 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed text-center">
              Always exploring new technologies and methodologies to stay current with the latest trends in AI and Data Science.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
