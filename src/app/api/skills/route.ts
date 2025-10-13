import { NextResponse } from 'next/server';

export async function GET() {
  const skillsData = [
    { 
      name: 'Healthcare', 
      icon: 'Heart', 
      level: 85, 
      status: 'Expert',
      color: 'from-green-500 to-emerald-500',
      description: 'Healthcare & Medical AI',
      keywords: ['Medical Data', 'Healthcare AI', 'Biomedical']
    },
    { 
      name: 'Analytics', 
      icon: 'BarChart3', 
      level: 97, 
      status: 'Expert',
      color: 'from-blue-500 to-cyan-500',
      description: 'Data Analysis & Statistics',
      keywords: ['Statistics', 'Data Analysis', 'BI']
    },
    { 
      name: 'ML/AI', 
      icon: 'Brain', 
      level: 82, 
      status: 'Advanced',
      color: 'from-purple-500 to-pink-500',
      description: 'Machine Learning & AI',
      keywords: ['ML', 'Deep Learning', 'Neural Networks']
    },
    { 
      name: 'Business', 
      icon: 'Target', 
      level: 80, 
      status: 'Advanced',
      color: 'from-orange-500 to-red-500',
      description: 'Business Operations',
      keywords: ['Operations', 'Process Optimization', 'KPIs']
    },
    { 
      name: 'Programming', 
      icon: 'Code2', 
      level: 75, 
      status: 'Proficient',
      color: 'from-red-500 to-pink-500',
      description: 'Python & SQL Development',
      keywords: ['Python', 'SQL', 'Data Engineering']
    },
    { 
      name: 'Visualization', 
      icon: 'Sparkles', 
      level: 70, 
      status: 'Proficient',
      color: 'from-amber-500 to-yellow-500',
      description: 'Data Visualization',
      keywords: ['Visualization', 'Storytelling', 'Dashboards']
    }
  ];

  const radarData = [
    { label: 'Healthcare', value: 85, color: '#10b981' },
    { label: 'Analytics', value: 97, color: '#3b82f6' },
    { label: 'ML/AI', value: 82, color: '#a855f7' },
    { label: 'Business', value: 80, color: '#f97316' },
    { label: 'Programming', value: 75, color: '#ef4444' },
    { label: 'Visualization', value: 70, color: '#f59e0b' }
  ];

  const stats = [
    { value: '4+', label: 'Years Experience', icon: 'TrendingUp' },
    { value: '15+', label: 'Projects Completed', icon: 'Star' },
    { value: '3', label: 'Certifications', icon: 'Target' },
    { value: '2', label: 'University Degrees', icon: 'Heart' }
  ];

  return NextResponse.json({
    skills: skillsData,
    radarData,
    stats
  });
}
