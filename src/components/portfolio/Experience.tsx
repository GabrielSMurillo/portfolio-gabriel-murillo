'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Calendar, Briefcase, MapPin } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: 'Senior Data Scientist',
    company: 'Healthcare Analytics Corp',
    location: 'Remote',
    period: '2022 - Present',
    description: [
      'Led development of ML models for patient outcome prediction (85% accuracy)',
      'Reduced hospital readmission rates by 30% through predictive analytics',
      'Built automated ETL pipelines processing 1M+ records daily'
    ],
    technologies: ['Python', 'TensorFlow', 'SQL', 'AWS', 'Docker']
  },
  {
    title: 'Data Scientist',
    company: 'MedTech Solutions',
    location: 'Bogotá, Colombia',
    period: '2020 - 2022',
    description: [
      'Developed NLP models for medical record analysis',
      'Improved operational efficiency by 40% through process optimization',
      'Created interactive dashboards for C-level executives'
    ],
    technologies: ['Python', 'Scikit-learn', 'Tableau', 'PostgreSQL']
  },
  {
    title: 'Biomedical Engineer',
    company: 'Hospital Universitario',
    location: 'Bogotá, Colombia',
    period: '2018 - 2020',
    description: [
      'Managed medical equipment maintenance and calibration',
      'Implemented data collection systems for clinical trials',
      'Collaborated with medical staff on research projects'
    ],
    technologies: ['MATLAB', 'Python', 'Excel', 'Medical Devices']
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey from biomedical engineering to data science
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Briefcase className="w-4 h-4" />
                      <span className="font-semibold text-foreground">{exp.company}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
