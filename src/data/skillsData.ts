export interface SkillDataPoint {
  label: string;
  value: number;
  level: 'Expert' | 'Advanced' | 'Proficient' | 'Developing' | 'Learning';
  emoji: string;
}

export const skillsData: SkillDataPoint[] = [
  { label: 'Healthcare', value: 85, level: 'Expert', emoji: '🏥' },
  { label: 'Analytics', value: 97, level: 'Expert', emoji: '📊' },
  { label: 'ML & AI', value: 82, level: 'Advanced', emoji: '🧠' },
  { label: 'Business', value: 80, level: 'Advanced', emoji: '💼' },
  { label: 'Programming', value: 75, level: 'Proficient', emoji: '🐍' },
  { label: 'Data Viz', value: 70, level: 'Proficient', emoji: '📈' },
  { label: 'Research', value: 60, level: 'Developing', emoji: '🔬' },
  { label: 'Front End', value: 60, level: 'Developing', emoji: '🎨' },
  { label: 'Back End', value: 25, level: 'Learning', emoji: '⚙️' },
  { label: 'DevOps', value: 30, level: 'Learning', emoji: '🔧' }
];

export const getLevelColor = (level: string): string => {
  const colors: Record<string, string> = {
    'Expert': 'text-green-500',
    'Advanced': 'text-blue-500',
    'Proficient': 'text-cyan-500',
    'Developing': 'text-yellow-500',
    'Learning': 'text-orange-500'
  };
  return colors[level] || 'text-gray-500';
};
