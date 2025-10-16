'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Heart, 
  Brain, 
  Target, 
  Users,
  TrendingUp,
  Award,
  BookOpen
} from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Innovation',
      description: 'Applying AI technology to solve healthcare challenges',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Social Impact',
      description: 'Creating solutions that improve quality of life',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Brain,
      title: 'Technical Excellence',
      description: 'Developing clean, scalable, and maintainable code',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Target,
      title: 'Measurable Results',
      description: 'Every project includes clear success metrics',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const achievements = [
    { icon: TrendingUp, value: '4+ Years', label: 'Experience', link: null },
    { icon: Award, value: '15+', label: 'Projects', link: '#projects' },
    { icon: BookOpen, value: '40%', label: 'KPI Improvement', link: null },
    { icon: Award, value: '16', label: 'Certifications', link: '#certifications' }
  ];

  return (
    <section id="about" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From biomedical engineering to data science: my deliberate journey to translate biological complexity into clarity
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a <strong className="text-primary">Data Scientist and AI Engineer</strong> who thrives at the intersection of complex problems and intelligent solutions. My background in <strong className="text-foreground">Biomedical Engineering</strong> and <strong className="text-foreground">Medical Training</strong> gave me deep expertise in healthcare—but my true passion is applying <strong className="text-primary">Machine Learning, Data Analytics, and AI</strong> to solve challenges across <em>any industry</em>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From building production-ready ML pipelines to automating operational workflows, I don&apos;t just analyze data—I transform it into actionable insights and scalable systems. Whether it&apos;s <strong className="text-foreground">healthcare, finance, e-commerce, or logistics</strong>, I bring a unique blend of technical rigor, domain adaptability, and business-focused thinking to every project.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m ready to leverage my expertise in <strong className="text-primary">Python, TensorFlow, MLOps, and cloud deployment</strong> to drive measurable impact in your organization.
              </p>
            </div>

            {/* Expertise Areas */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Areas of Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Healthcare AI', 'Machine Learning', 'Data Analytics', 
                  'Predictive Modeling', 'Process Optimization', 'Python',
                  'TensorFlow', 'Statistical Analysis', 'Research Methods'
                ].map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Call to Action Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block"
            >
              <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Target className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">Ready to collaborate?</h4>
                      <p className="text-sm text-muted-foreground">
                        Let&apos;s discuss how data science can transform your operations
                      </p>
                    </div>
                    <div className="text-primary group-hover:translate-x-2 transition-transform">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.a>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className={`w-12 h-12 bg-gradient-to-br ${value.color} rounded-lg flex items-center justify-center mb-4`}>
                      <value.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => {
              const AchievementCard = (
                <Card className={`text-center p-6 ${achievement.link ? 'hover:shadow-lg hover:scale-105 transition-all cursor-pointer group' : 'hover:shadow-md transition-shadow'}`}>
                  <CardContent className="p-0">
                    <achievement.icon className={`w-8 h-8 mx-auto mb-2 text-primary ${achievement.link ? 'group-hover:scale-110 transition-transform' : ''}`} />
                    <div className={`text-2xl font-bold mb-1 ${achievement.link ? 'group-hover:text-primary transition-colors' : ''}`}>{achievement.value}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </CardContent>
                </Card>
              );

              return (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {achievement.link ? (
                    <a href={achievement.link}>
                      {AchievementCard}
                    </a>
                  ) : (
                    AchievementCard
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
