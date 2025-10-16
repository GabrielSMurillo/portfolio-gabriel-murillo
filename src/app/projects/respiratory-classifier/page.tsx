'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { 
  Github, 
  FileText, 
  ArrowLeft, 
  Activity, 
  Brain,
  CheckCircle2,
  TrendingUp,
  Zap,
  Code2,
  Database,
  Layers,
  LineChart
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '@/hooks';
import { TechIcon } from '@/components/portfolio/TechIcon';
import { getTechIcon } from '@/utils/techIcons';

export default function RespiratoryClassifierPage() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'overview' | 'methodology' | 'results' | 'code'>('overview');

  const techStack = [
    'Python', 'PyTorch', 'FastAPI', 'Docker', 'Deep Learning',
    'Audio Processing', 'MLOps'
  ];

  const metrics = [
    { label: 'F1-Score', value: '0.91', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Pathologies', value: '8', icon: Activity, color: 'text-blue-400' },
    { label: 'Model Size', value: '23MB', icon: Database, color: 'text-purple-400' },
    { label: 'Inference', value: '<200ms', icon: Zap, color: 'text-yellow-400' },
  ];

  return (
    <TooltipProvider>
      <div className={`min-h-screen ${isDark ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900' : 'bg-gradient-to-b from-white via-blue-50/30 to-white'}`}>
        {/* Hero Section */}
        <section className={`relative py-20 overflow-hidden ${
          isDark ? 'bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900' : 'bg-gradient-to-br from-white via-blue-100/30 to-white'
        }`}>
          <div className="container mx-auto px-6 relative z-10">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8"
            >
              <Link href="/#projects">
                <Button 
                  variant="ghost" 
                  className={`group ${isDark ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
                >
                  <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back to Projects
                </Button>
              </Link>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Project Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="bg-rose-600 text-white px-4 py-2 text-sm font-bold mb-6">
                  🏥 Healthcare AI
                </Badge>

                <h1 className={`text-4xl md:text-5xl font-bold mb-6 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Respiratory Sound Classifier
                </h1>

                <p className={`text-xl mb-8 leading-relaxed ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  End-to-end AI system to classify <span className="font-bold text-blue-400">8 respiratory pathologies</span> from lung audio, achieving an F1-score of <span className="font-bold text-green-400">0.91</span> with production-ready deployment.
                </p>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {metrics.map((metric) => (
                    <Card key={metric.label} className={`p-4 ${
                      isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                    }`}>
                      <metric.icon className={`w-6 h-6 mb-2 ${metric.color}`} />
                      <div className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {metric.value}
                      </div>
                      <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {metric.label}
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-xl"
                    asChild
                  >
                    <a href="https://github.com/GabrielSMurillo/proyecto-cero-epoc" target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className={`${isDark ? 'border-slate-600 hover:bg-slate-800' : 'border-gray-300 hover:bg-gray-100'}`}
                    asChild
                  >
                    <a href="/docs/proyect_zero_copd.pdf" target="_blank">
                      <FileText className="w-5 h-5 mr-2" />
                      Technical Report
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Right: Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className={`relative rounded-2xl overflow-hidden shadow-2xl ${
                  isDark ? 'shadow-blue-500/20' : 'shadow-blue-500/30'
                }`}>
                  <Image
                    src="/img/lungs.webp"
                    alt="Respiratory Classifier"
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold">Status:</span>
                        <span className="text-green-400 font-bold flex items-center">
                          <CheckCircle2 className="w-4 h-4 mr-1" />
                          Production Ready
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12"
            >
              <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                TECHNOLOGY STACK
              </p>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => {
                  const techIcon = getTechIcon(tech);
                  return (
                    <Tooltip key={tech} delayDuration={200}>
                      <TooltipTrigger asChild>
                        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                          isDark
                            ? 'bg-slate-800/80 border border-slate-700 hover:bg-slate-700'
                            : 'bg-white border-2 border-gray-200 hover:border-blue-300'
                        }`}>
                          <TechIcon
                            src={techIcon.iconUrl}
                            alt={techIcon.name}
                            fallbackEmoji={techIcon.emoji}
                            size={20}
                          />
                          <span className={`text-sm font-semibold ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {tech}
                          </span>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        {tech}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className={`sticky top-0 z-40 backdrop-blur-md border-b ${
          isDark ? 'border-slate-700/50 bg-slate-900/80' : 'border-gray-200 bg-white/80'
        }`}>
          <div className="container mx-auto px-6">
            <div className="flex gap-2 overflow-x-auto py-4">
              {[
                { id: 'overview', label: 'Overview', icon: Activity },
                { id: 'methodology', label: 'Methodology', icon: Brain },
                { id: 'results', label: 'Results', icon: TrendingUp },
                { id: 'code', label: 'Implementation', icon: Code2 }
              ].map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'default' : 'ghost'}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-16">
          <div className="container mx-auto px-6 max-w-6xl">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Problem Statement */}
                <Card className={`p-8 ${
                  isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                }`}>
                  <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    🎯 Problem Statement
                  </h2>
                  <p className={`text-lg leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Early diagnosis of respiratory diseases is crucial for effective treatment, but requires specialized medical expertise and expensive equipment. Many rural areas lack access to pulmonologists, and traditional diagnostic methods (auscultation) are highly subjective and dependent on physician experience.
                  </p>
                  <div className={`mt-6 p-4 rounded-lg ${
                    isDark ? 'bg-red-900/20 border border-red-700/50' : 'bg-red-50 border border-red-200'
                  }`}>
                    <p className={`font-semibold ${isDark ? 'text-red-400' : 'text-red-700'}`}>
                      <strong>Impact:</strong> Delayed diagnosis leads to disease progression, increased mortality, and higher treatment costs.
                    </p>
                  </div>
                </Card>

                {/* Solution */}
                <Card className={`p-8 ${
                  isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                }`}>
                  <h2 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    💡 Solution Approach
                  </h2>
                  <p className={`text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Developed an end-to-end deep learning system that classifies respiratory sounds into 8 pathology categories using state-of-the-art computer vision techniques applied to audio spectrograms.
                  </p>
                  
                  <div className={`p-6 rounded-xl ${
                    isDark ? 'bg-gradient-to-br from-blue-900/30 to-purple-900/30 border border-blue-700/50' : 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200'
                  }`}>
                    <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      Key Innovations
                    </h3>
                    <ul className="space-y-3">
                      {[
                        'Systematic comparison of 3 architectures (Random Forest, 1D-CNN, 2D-CNN)',
                        'Transfer learning with EfficientNet-B0 on Mel-spectrograms',
                        'Custom data augmentation for minority class balancing',
                        'Calibrated confidence scores for clinical decision support',
                        'Production-ready REST API with <200ms inference time'
                      ].map((item, i) => (
                        <li key={i} className={`flex items-start gap-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Methodology Tab */}
            {activeTab === 'methodology' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <h2 className={`text-4xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  🧠 Technical Methodology
                </h2>

                {/* Architecture Steps */}
                <div className="space-y-6">
                  {[
                    {
                      title: '1. Audio Preprocessing',
                      description: 'Convert raw audio to Mel-spectrograms with noise reduction and normalization',
                      icon: Activity,
                      tech: 'Librosa, NumPy'
                    },
                    {
                      title: '2. Feature Extraction',
                      description: '2D CNN feature extraction from spectrograms with data augmentation',
                      icon: Layers,
                      tech: 'PyTorch, torchvision'
                    },
                    {
                      title: '3. Model Architecture',
                      description: 'EfficientNet-B0 with transfer learning, custom classification head',
                      icon: Brain,
                      tech: 'EfficientNet, PyTorch'
                    },
                    {
                      title: '4. Training & Validation',
                      description: 'K-fold cross-validation, early stopping, class balancing',
                      icon: LineChart,
                      tech: 'scikit-learn, PyTorch'
                    },
                    {
                      title: '5. Deployment',
                      description: 'FastAPI REST API with Docker containerization',
                      icon: Zap,
                      tech: 'FastAPI, Docker'
                    }
                  ].map((step, index) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className={`p-6 ${
                        isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                      }`}>
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-4 rounded-xl">
                            <step.icon className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                              {step.title}
                            </h3>
                            <p className={`mb-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                              {step.description}
                            </p>
                            <Badge className={`${
                              isDark ? 'bg-blue-900/40 text-blue-400 border-blue-700' : 'bg-blue-100 text-blue-800 border-blue-300'
                            } border`}>
                              {step.tech}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Results Tab */}
            {activeTab === 'results' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <h2 className={`text-4xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  📈 Results & Impact
                </h2>

                {/* Performance Metrics */}
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { metric: 'Overall Accuracy', value: '91.2%', description: 'Across all 8 pathologies' },
                    { metric: 'Precision', value: '89.7%', description: 'Positive prediction accuracy' },
                    { metric: 'Recall', value: '91.8%', description: 'True positive rate' }
                  ].map((item) => (
                    <Card key={item.metric} className={`p-6 ${
                      isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                    }`}>
                      <div className="text-4xl font-bold mb-2 text-green-400">
                        {item.value}
                      </div>
                      <div className={`text-lg font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {item.metric}
                      </div>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.description}
                      </p>
                    </Card>
                  ))}
                </div>

                {/* Improvements */}
                <Card className={`p-8 ${
                  isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    ✅ Key Improvements Achieved
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { title: 'Minority Class Recall', before: '45%', after: '87%', improvement: '+93%' },
                      { title: 'Inference Speed', before: '~2s', after: '<200ms', improvement: '10x faster' },
                      { title: 'Model Size', before: '180MB', after: '23MB', improvement: '87% smaller' },
                      { title: 'Production Status', before: 'Notebook', after: 'Docker API', improvement: 'Deployable' }
                    ].map((result) => (
                      <div key={result.title} className={`p-4 rounded-lg ${
                        isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                      }`}>
                        <h4 className={`font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {result.title}
                        </h4>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {result.before}
                          </span>
                          <span className="text-xl">→</span>
                          <span className="font-bold text-green-400">
                            {result.after}
                          </span>
                        </div>
                        <Badge className="bg-green-600 text-white">
                          {result.improvement}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Code Tab */}
            {activeTab === 'code' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <h2 className={`text-4xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  💻 Implementation Details
                </h2>

                <Card className={`p-8 ${
                  isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    🔑 Backend Requirements
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Required */}
                    <div>
                      <h4 className={`font-bold mb-4 text-green-400`}>
                        ✅ Required Components
                      </h4>
                      <ul className="space-y-2">
                        {[
                          'FastAPI application',
                          'PyTorch model loading',
                          'Audio preprocessing',
                          'CORS configuration',
                          'Health check endpoint',
                          'Error handling & logging'
                        ].map((item, i) => (
                          <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Optional */}
                    <div>
                      <h4 className={`font-bold mb-4 text-yellow-400`}>
                        ⚡ Recommended Additions
                      </h4>
                      <ul className="space-y-2">
                        {[
                          'Redis for result caching',
                          'PostgreSQL for history',
                          'JWT authentication',
                          'Rate limiting',
                          'Prometheus metrics',
                          'S3 for file storage'
                        ].map((item, i) => (
                          <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                            <Zap className="w-4 h-4 text-yellow-400 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Deployment */}
                <Card className={`p-8 ${
                  isDark ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-gray-200'
                }`}>
                  <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    ☁️ Deployment Recommendations
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { platform: 'Hugging Face Spaces', cost: 'FREE', specs: 'CPU, 16GB RAM', recommended: true },
                      { platform: 'Railway.app', cost: '$5-10/mo', specs: '1GB RAM', recommended: true },
                      { platform: 'AWS EC2', cost: '$15-20/mo', specs: '2GB RAM', recommended: false }
                    ].map((option) => (
                      <div
                        key={option.platform}
                        className={`p-4 rounded-lg ${
                          option.recommended
                            ? (isDark ? 'bg-green-900/20 border-2 border-green-700' : 'bg-green-50 border-2 border-green-300')
                            : (isDark ? 'bg-slate-700/50' : 'bg-gray-100')
                        }`}
                      >
                        <div className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {option.platform}
                        </div>
                        <div className={`text-2xl font-bold mb-2 ${
                          option.cost === 'FREE' ? 'text-green-400' : 'text-blue-400'
                        }`}>
                          {option.cost}
                        </div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{option.specs}</p>
                        {option.recommended && (
                          <Badge className="mt-2 bg-green-600 text-white text-xs">Recommended</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className={`py-16 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <Card className={`p-10 text-center ${
              isDark
                ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-700/30'
                : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
            }`}>
              <h3 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Interested in This Project?
              </h3>
              <p className={`text-lg mb-8 max-w-2xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Explore the code, read the technical report, or check out my other ML/AI projects
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600" asChild>
                  <Link href="/#projects">View All Projects</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/#contact">Get in Touch</Link>
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </TooltipProvider>
  );
}
