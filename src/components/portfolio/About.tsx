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
    { icon: TrendingUp, value: '4+ Years', label: 'Experience' },
    { icon: Award, value: '15+', label: 'Projects' },
    { icon: BookOpen, value: '3', label: 'Certifications' },
    { icon: Heart, value: '2', label: 'Degrees' }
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
            Bridging biomedical engineering and data science to create impactful healthcare solutions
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
            <div>
              <h3 className="text-2xl font-semibold mb-4">Biomedical Engineer turned Data Scientist</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a strong foundation in biomedical engineering and advanced expertise in data science, 
                I specialize in developing machine learning models and data solutions that address complex 
                healthcare and operational challenges.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My unique background allows me to bridge the gap between medical knowledge and technical 
                implementation, creating solutions that are both innovative and practical in real-world 
                healthcare settings.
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

            {/* Call to Action */}
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
              <CardContent className="p-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Ready to collaborate?</h4>
                    <p className="text-sm text-muted-foreground">
                      Let&apos;s discuss how data science can transform your healthcare operations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center p-6">
                  <CardContent className="p-0">
                    <achievement.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold mb-1">{achievement.value}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
