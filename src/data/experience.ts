export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string[];
  type: 'work' | 'education';
  logo?: string;
}

export const experiences: Experience[] = [
  {
    id: 'fesna',
    title: 'Technical Instructor',
    company: 'FESNA',
    location: 'Bogotá, Colombia',
    startDate: 'Sep 2024',
    endDate: 'Mar 2025',
    description: [
      'Taught Python, Excel, and data analysis to 100+ professionals',
      'Developed curriculum for data-driven decision making',
      'Mentored students on portfolio projects and career development',
      'Created hands-on workshops focusing on practical data skills'
    ],
    type: 'work'
  },
  {
    id: 'teleperformance',
    title: 'Operations Supervisor',
    company: 'Teleperformance',
    location: 'Bogotá, Colombia',
    startDate: 'Jun 2022',
    endDate: 'Sep 2023',
    description: [
      'Supervised team of 15-20 agents with data-driven KPI tracking',
      'Analyzed performance metrics to improve efficiency by 25%',
      'Implemented coaching strategies based on quantitative analysis',
      'Developed automated reporting systems for operational insights'
    ],
    type: 'work'
  },
  {
    id: 'universidad',
    title: 'B.Sc. Biomedical Engineering',
    company: 'Universidad de los Andes',
    location: 'Bogotá, Colombia',
    startDate: '2017',
    endDate: '2022',
    description: [
      'Focus: Signal processing, medical imaging, healthcare systems',
      'Capstone: ML model for disease prediction using biomedical data',
      'Relevant coursework: Statistics, Data Analysis, Programming',
      'Research: Applied machine learning to biomedical signal classification'
    ],
    type: 'education'
  }
];

export const getWorkExperience = () => {
  return experiences.filter(exp => exp.type === 'work');
};

export const getEducation = () => {
  return experiences.filter(exp => exp.type === 'education');
};

export const getExperienceById = (id: string) => {
  return experiences.find(exp => exp.id === id);
};