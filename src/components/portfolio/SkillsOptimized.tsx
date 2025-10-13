'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { 
  Heart, BarChart3, Brain, Target, Code2, Sparkles, 
  TrendingUp, Star
} from 'lucide-react';

// Skills data optimizada
const skillsData = [
  { 
    name: 'Healthcare', 
    icon: Heart, 
    level: 85, 
    status: 'Expert',
    color: 'from-green-500 to-emerald-500',
    description: 'Healthcare & Medical AI',
    keywords: ['Medical Data', 'Healthcare AI', 'Biomedical']
  },
  { 
    name: 'Analytics', 
    icon: BarChart3, 
    level: 97, 
    status: 'Expert',
    color: 'from-blue-500 to-cyan-500',
    description: 'Data Analysis & Statistics',
    keywords: ['Statistics', 'Data Analysis', 'BI']
  },
  { 
    name: 'ML/AI', 
    icon: Brain, 
    level: 82, 
    status: 'Advanced',
    color: 'from-purple-500 to-pink-500',
    description: 'Machine Learning & AI',
    keywords: ['ML', 'Deep Learning', 'Neural Networks']
  },
  { 
    name: 'Business', 
    icon: Target, 
    level: 80, 
    status: 'Advanced',
    color: 'from-orange-500 to-red-500',
    description: 'Business Operations',
    keywords: ['Operations', 'Process Optimization', 'KPIs']
  },
  { 
    name: 'Programming', 
    icon: Code2, 
    level: 75, 
    status: 'Proficient',
    color: 'from-red-500 to-pink-500',
    description: 'Python & SQL Development',
    keywords: ['Python', 'SQL', 'Data Engineering']
  },
  { 
    name: 'Visualization', 
    icon: Sparkles, 
    level: 70, 
    status: 'Proficient',
    color: 'from-amber-500 to-yellow-500',
    description: 'Data Visualization',
    keywords: ['Visualization', 'Storytelling', 'Dashboards']
  }
];

// Componente de Skill Card optimizado
const SkillCard: React.FC<{ skill: typeof skillsData[0]; index: number }> = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Card className={`h-full transition-all duration-300 hover:shadow-xl hover:scale-105 border-2 ${
        isHovered ? 'border-primary/50 shadow-primary/20' : 'border-border'
      }`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className={`w-12 h-12 bg-gradient-to-br ${skill.color} rounded-lg flex items-center justify-center`}>
              <skill.icon className="w-6 h-6 text-white" />
            </div>
            <Badge variant="secondary" className="text-xs">
              {skill.status}
            </Badge>
          </div>
          <CardTitle className="text-lg">{skill.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">{skill.description}</p>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span>Proficiency</span>
              <span className="font-medium">{skill.level}%</span>
            </div>
            <Progress value={skill.level} className="h-2" />
          </div>

          <div className="flex flex-wrap gap-1">
            {skill.keywords.slice(0, 3).map((keyword, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Componente de Radar Chart simplificado y optimizado
const SimpleRadarChart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const radarData = useMemo(() => [
    { label: 'Healthcare', value: 85, color: '#10b981' },
    { label: 'Analytics', value: 97, color: '#3b82f6' },
    { label: 'ML/AI', value: 82, color: '#a855f7' },
    { label: 'Business', value: 80, color: '#f97316' },
    { label: 'Programming', value: 75, color: '#ef4444' },
    { label: 'Visualization', value: 70, color: '#f59e0b' }
  ], []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 40;
    const angleStep = (Math.PI * 2) / radarData.length;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    for (let level = 1; level <= 5; level++) {
      ctx.beginPath();
      for (let i = 0; i <= radarData.length; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = centerX + Math.cos(angle) * (radius * level / 5);
        const y = centerY + Math.sin(angle) * (radius * level / 5);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Draw axes
    radarData.forEach((_, index) => {
      const angle = index * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      );
      ctx.stroke();
    });

    // Draw data
    ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    radarData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const value = item.value / 100;
      const x = centerX + Math.cos(angle) * (radius * value);
      const y = centerY + Math.sin(angle) * (radius * value);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw points and labels
    radarData.forEach((item, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const value = item.value / 100;
      const x = centerX + Math.cos(angle) * (radius * value);
      const y = centerY + Math.sin(angle) * (radius * value);

      // Draw point
      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Draw label
      ctx.fillStyle = '#374151';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const labelX = centerX + Math.cos(angle) * (radius + 25);
      const labelY = centerY + Math.sin(angle) * (radius + 25);
      ctx.fillText(item.label, labelX, labelY);
    });

  }, [radarData]);

  return (
    <div className="flex justify-center">
      <canvas 
        ref={canvasRef} 
        width={300} 
        height={300}
        className="max-w-full h-auto"
      />
    </div>
  );
};

export const SkillsOptimized: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="skills"
      className="py-20 bg-gradient-to-b from-background to-muted/20"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Core competencies that drive impactful solutions
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>

          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <Card className="w-full max-w-md p-6">
              <CardHeader>
                <CardTitle className="text-center">Skills Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <SimpleRadarChart />
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Visual representation of core competencies
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '4+', label: 'Years Experience', icon: TrendingUp },
              { value: '15+', label: 'Projects Completed', icon: Star },
              { value: '3', label: 'Certifications', icon: Target },
              { value: '2', label: 'University Degrees', icon: Heart }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
