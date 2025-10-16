export interface TechIcon {
  name: string;
  iconUrl: string;
  emoji: string;
}

export const techIconsMap: Record<string, TechIcon> = {
  // Programming Languages
  'Python': { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🐍' },
  'R': { name: 'R', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', emoji: '📊' },
  'TypeScript': { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', emoji: '📘' },
  
  // ML/DL Frameworks
  'PyTorch': { name: 'PyTorch', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', emoji: '🔥' },
  'TensorFlow': { name: 'TensorFlow', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', emoji: '🧠' },
  'Keras': { name: 'Keras', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg', emoji: '🧠' },
  'Scikit-learn': { name: 'Scikit-learn', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '🤖' },
  'Deep Learning': { name: 'Deep Learning', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', emoji: '🧠' },
  'Machine Learning': { name: 'Machine Learning', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '🤖' },
  
  // NLP & LLM
  'LangChain': { name: 'LangChain', iconUrl: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', emoji: '⛓️' },
  'OpenAI API': { name: 'OpenAI', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', emoji: '🤖' },
  'spaCy': { name: 'spaCy', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/SpaCy_logo.svg', emoji: '💬' },
  'RAG': { name: 'RAG', iconUrl: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', emoji: '🔍' },
  
  // Computer Vision
  'OpenCV': { name: 'OpenCV', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', emoji: '👁️' },
  'Computer Vision': { name: 'Computer Vision', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', emoji: '👁️' },
  'XAI': { name: 'XAI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', emoji: '🔬' },
  
  // Data Processing
  'Pandas': { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', emoji: '🐼' },
  'NumPy': { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', emoji: '🔢' },
  'BeautifulSoup': { name: 'BeautifulSoup', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🍲' },
  'Web Scraping': { name: 'Web Scraping', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🕷️' },
  
  // Visualization
  'Matplotlib': { name: 'Matplotlib', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', emoji: '📈' },
  'Plotly Dash': { name: 'Plotly', iconUrl: 'https://avatars.githubusercontent.com/u/5997976?s=200&v=4', emoji: '📊' },
  
  // Web Frameworks
  'FastAPI': { name: 'FastAPI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', emoji: '⚡' },
  'Streamlit': { name: 'Streamlit', iconUrl: 'https://streamlit.io/images/brand/streamlit-mark-color.svg', emoji: '🎈' },
  'API': { name: 'API', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', emoji: '🔌' },
  'REST API': { name: 'REST API', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', emoji: '🔌' },
  
  // Databases
  'PostgreSQL': { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', emoji: '🐘' },
  'MongoDB': { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', emoji: '🍃' },
  'Supabase': { name: 'Supabase', iconUrl: 'https://avatars.githubusercontent.com/u/54469796?s=200&v=4', emoji: '⚡' },
  'SQLite': { name: 'SQLite', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg', emoji: '💾' },
  'Vector DB': { name: 'Vector DB', iconUrl: 'https://avatars.githubusercontent.com/u/54469796?s=200&v=4', emoji: '🔢' },
  
  // DevOps & Tools
  'Docker': { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', emoji: '🐳' },
  'MLOps': { name: 'MLOps', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', emoji: '🚀' },
  'n8n': { name: 'n8n', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', emoji: '🔄' },
  
  // Other
  'Audio Processing': { name: 'Audio', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🎵' },
  'Statistical Analysis': { name: 'Stats', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', emoji: '📊' },
  'Mathematical Modeling': { name: 'Math', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🔢' },
  'Epidemiology': { name: 'Epidemiology', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🦠' },
  'Simulation': { name: 'Simulation', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🎯' },
  'ML Classification': { name: 'Classification', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '📊' },
};

export const getTechIcon = (techName: string): TechIcon => {
  return techIconsMap[techName] || {
    name: techName,
    iconUrl: '',
    emoji: '⚙️'
  };
};

// Category badges configuration
export const categoryConfig = {
  'Healthcare': {
    color: 'bg-rose-600',
    lightColor: 'bg-rose-100 text-rose-800 border-rose-300',
    darkColor: 'bg-rose-600 text-white border-rose-500',
    icon: '🏥',
    gradient: 'from-rose-500 to-pink-600'
  },
  'Analytics': {
    color: 'bg-blue-600',
    lightColor: 'bg-blue-100 text-blue-800 border-blue-300',
    darkColor: 'bg-blue-600 text-white border-blue-500',
    icon: '📊',
    gradient: 'from-blue-500 to-cyan-600'
  },
  'ML/AI': {
    color: 'bg-purple-600',
    lightColor: 'bg-purple-100 text-purple-800 border-purple-300',
    darkColor: 'bg-purple-600 text-white border-purple-500',
    icon: '🤖',
    gradient: 'from-purple-500 to-indigo-600'
  }
};
