export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
  category: string;
}

export const skills: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 80, icon: '🐍', category: 'languages' },
      { name: 'SQL', level: 60, icon: '🗄️', category: 'languages' },
      { name: 'R', level: 30, icon: '📊', category: 'languages' },
      { name: 'JavaScript', level: 40, icon: '🌐', category: 'languages' },
    ]
  },
  {
    title: 'Machine Learning & AI',
    skills: [
      { name: 'PyTorch', level: 75, icon: '🔥', category: 'ml' },
      { name: 'TensorFlow', level: 70, icon: '🧠', category: 'ml' },
      { name: 'scikit-learn', level: 80, icon: '🤖', category: 'ml' },
      { name: 'XGBoost', level: 75, icon: '🌲', category: 'ml' },
      { name: 'Keras', level: 65, icon: '🔷', category: 'ml' },
      { name: 'MLflow', level: 60, icon: '📈', category: 'ml' },
    ]
  },
  {
    title: 'Data Analysis & Visualization',
    skills: [
      { name: 'Pandas', level: 85, icon: '🐼', category: 'data' },
      { name: 'NumPy', level: 80, icon: '🔢', category: 'data' },
      { name: 'Matplotlib', level: 75, icon: '📊', category: 'data' },
      { name: 'Seaborn', level: 70, icon: '🎨', category: 'data' },
      { name: 'Plotly', level: 65, icon: '📈', category: 'data' },
      { name: 'Excel', level: 90, icon: '📋', category: 'data' },
      { name: 'Power BI', level: 50, icon: '💼', category: 'data' },
      { name: 'Tableau', level: 45, icon: '📊', category: 'data' },
    ]
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git/GitHub', level: 75, icon: '🔧', category: 'tools' },
      { name: 'Docker', level: 65, icon: '🐳', category: 'tools' },
      { name: 'Jupyter', level: 85, icon: '📓', category: 'tools' },
      { name: 'VS Code', level: 80, icon: '💻', category: 'tools' },
      { name: 'FastAPI', level: 70, icon: '⚡', category: 'tools' },
      { name: 'Streamlit', level: 60, icon: '🖥️', category: 'tools' },
      { name: 'Linux', level: 55, icon: '🐧', category: 'tools' },
      { name: 'AWS', level: 40, icon: '☁️', category: 'tools' },
    ]
  }
];

export const softSkills = [
  'Data Storytelling',
  'Technical Communication',
  'Team Collaboration',
  'Mentoring & Teaching',
  'Analytical Thinking',
  'Problem Solving',
  'Project Management',
  'Continuous Learning'
];

export const getSkillsByCategory = (category: string) => {
  return skills.find(skillGroup => skillGroup.title === category)?.skills || [];
};

export const getAllSkills = () => {
  return skills.flatMap(skillGroup => skillGroup.skills);
};