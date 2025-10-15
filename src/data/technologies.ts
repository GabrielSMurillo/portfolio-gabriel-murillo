export interface Technology {
  name: string;
  iconUrl: string;
  category: 'core' | 'ml' | 'stats' | 'viz' | 'ops' | 'db' | 'web' | 'bigdata' | 'tools';
}

export const technologies: Technology[] = [
  // Core Data Science & ML
  { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', category: 'core' },
  { name: 'R', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', category: 'core' },
  { name: 'TensorFlow', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', category: 'core' },
  { name: 'PyTorch', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', category: 'core' },
  { name: 'Scikit-learn', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', category: 'core' },
  { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', category: 'core' },
  { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', category: 'core' },
  { name: 'Jupyter', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg', category: 'core' },
  { name: 'Keras', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg', category: 'ml' },
  
  // Advanced ML & Deep Learning
  { name: 'XGBoost', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/69/XGBoost_logo.png', category: 'ml' },
  { name: 'Hugging Face', iconUrl: 'https://huggingface.co/front/assets/huggingface_logo.svg', category: 'ml' },
  { name: 'LangChain', iconUrl: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', category: 'ml' },
  { name: 'MLflow', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/MLflow_logo.png', category: 'ml' },
  
  // Computer Vision & NLP
  { name: 'OpenCV', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', category: 'ml' },
  { name: 'spaCy', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/SpaCy_logo.svg', category: 'ml' },
  
  // Statistical Tools
  { name: 'Excel', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg', category: 'stats' },
  { name: 'SPSS', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/10/SPSS_logo.svg', category: 'stats' },
  
  // Visualization
  { name: 'Plotly', iconUrl: 'https://avatars.githubusercontent.com/u/5997976?s=200&v=4', category: 'viz' },
  { name: 'Tableau', iconUrl: 'https://cdn.worldvectorlogo.com/logos/tableau-software.svg', category: 'viz' },
  { name: 'Power BI', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', category: 'viz' },
  { name: 'Matplotlib', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', category: 'viz' },
  { name: 'Seaborn', iconUrl: 'https://seaborn.pydata.org/_images/logo-mark-lightbg.svg', category: 'viz' },
  { name: 'D3.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/d3js/d3js-original.svg', category: 'viz' },
  
  // Cloud & MLOps
  { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', category: 'ops' },
  { name: 'Kubernetes', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', category: 'ops' },
  { name: 'AWS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'ops' },
  { name: 'Azure', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', category: 'ops' },
  { name: 'GCP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', category: 'ops' },
  { name: 'GitHub Actions', iconUrl: 'https://avatars.githubusercontent.com/u/44036562?s=200&v=4', category: 'ops' },
  { name: 'Airflow', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg', category: 'ops' },
  
  // Databases
  { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', category: 'db' },
  { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', category: 'db' },
  { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', category: 'db' },
  { name: 'Redis', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', category: 'db' },
  { name: 'Snowflake', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg', category: 'db' },
  { name: 'Elasticsearch', iconUrl: 'https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt36f2da8d650732a0/5d0823c3d8ff351753cbc99f/logo-elasticsearch-32-color.svg', category: 'db' },
  
  // Web Development
  { name: 'React', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', category: 'web' },
  { name: 'Next.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', category: 'web' },
  { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', category: 'web' },
  { name: 'Tailwind CSS', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg', category: 'web' },
  { name: 'FastAPI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', category: 'web' },
  { name: 'Flask', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg', category: 'web' },
  { name: 'Streamlit', iconUrl: 'https://streamlit.io/images/brand/streamlit-mark-color.svg', category: 'web' },
  
  // Big Data
  { name: 'Apache Spark', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Apache_Spark_logo.svg', category: 'bigdata' },
  { name: 'Hadoop', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hadoop/hadoop-original.svg', category: 'bigdata' },
  
  // Tools & Frameworks
  { name: 'Git', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', category: 'tools' },
  { name: 'GitHub', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', category: 'tools' },
  { name: 'VS Code', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', category: 'tools' },
  { name: 'Linux', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', category: 'tools' },
  { name: 'Anaconda', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg', category: 'tools' },
];

export interface SkillWithIcon {
  name: string;
  iconUrl: string;
  emoji?: string;
  color: string;
  textColor: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  gradient: string;
  skills: SkillWithIcon[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Machine Learning & AI',
    icon: '🤖',
    gradient: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Scikit-learn', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '🤖', color: 'bg-orange-500', textColor: 'text-white' },
      { name: 'XGBoost', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/69/XGBoost_logo.png', emoji: '🚀', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'Random Forest', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '🌲', color: 'bg-green-700', textColor: 'text-white' },
      { name: 'SVM', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', emoji: '📐', color: 'bg-purple-600', textColor: 'text-white' },
    ],
  },
  {
    title: 'Deep Learning',
    icon: '🧠',
    gradient: 'from-orange-500 to-red-500',
    skills: [
      { name: 'TensorFlow', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', emoji: '🧠', color: 'bg-orange-600', textColor: 'text-white' },
      { name: 'PyTorch', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', emoji: '🔥', color: 'bg-red-600', textColor: 'text-white' },
      { name: 'Keras', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg', emoji: '🧠', color: 'bg-red-700', textColor: 'text-white' },
      { name: 'Hugging Face', iconUrl: 'https://huggingface.co/front/assets/huggingface_logo.svg', emoji: '🤗', color: 'bg-yellow-400', textColor: 'text-gray-900' },
      { name: 'LangChain', iconUrl: 'https://avatars.githubusercontent.com/u/126733545?s=200&v=4', emoji: '⛓️', color: 'bg-green-600', textColor: 'text-white' },
      { name: 'OpenCV', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', emoji: '👁️', color: 'bg-blue-700', textColor: 'text-white' },
    ],
  },
  {
    title: 'Natural Language Processing',
    icon: '💬',
    gradient: 'from-green-500 to-teal-500',
    skills: [
      { name: 'Transformers', iconUrl: 'https://huggingface.co/front/assets/huggingface_logo.svg', emoji: '🤗', color: 'bg-yellow-500', textColor: 'text-gray-900' },
      { name: 'spaCy', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/88/SpaCy_logo.svg', emoji: '💬', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'BERT', iconUrl: 'https://huggingface.co/front/assets/huggingface_logo.svg', emoji: '🤖', color: 'bg-indigo-600', textColor: 'text-white' },
      { name: 'GPT Models', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', emoji: '🤖', color: 'bg-teal-600', textColor: 'text-white' },
    ],
  },
  {
    title: 'Statistical Analysis',
    icon: '📈',
    gradient: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'R', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', emoji: '📊', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'SPSS', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/10/SPSS_logo.svg', emoji: '📈', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'Excel', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg', emoji: '📊', color: 'bg-green-600', textColor: 'text-white' },
      { name: 'SciPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🔬', color: 'bg-blue-800', textColor: 'text-white' },
    ],
  },
  {
    title: 'Data Wrangling',
    icon: '🔧',
    gradient: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Pandas', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', emoji: '🐼', color: 'bg-indigo-600', textColor: 'text-white' },
      { name: 'NumPy', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', emoji: '🔢', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'Apache Spark', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/Apache_Spark_logo.svg', emoji: '⚡', color: 'bg-orange-600', textColor: 'text-white' },
      { name: 'SQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', emoji: '🗄️', color: 'bg-blue-800', textColor: 'text-white' },
    ],
  },
  {
    title: 'Data Visualization',
    icon: '📊',
    gradient: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Matplotlib', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg', emoji: '📈', color: 'bg-blue-500', textColor: 'text-white' },
      { name: 'Seaborn', iconUrl: 'https://seaborn.pydata.org/_images/logo-mark-lightbg.svg', emoji: '🌊', color: 'bg-teal-600', textColor: 'text-white' },
      { name: 'Plotly', iconUrl: 'https://avatars.githubusercontent.com/u/5997976?s=200&v=4', emoji: '📊', color: 'bg-indigo-600', textColor: 'text-white' },
      { name: 'Tableau', iconUrl: 'https://cdn.worldvectorlogo.com/logos/tableau-software.svg', emoji: '📊', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'Power BI', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', emoji: '⚡', color: 'bg-yellow-500', textColor: 'text-gray-900' },
      { name: 'D3.js', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/d3js/d3js-original.svg', emoji: '📊', color: 'bg-orange-600', textColor: 'text-white' },
    ],
  },
  {
    title: 'MLOps & Deployment',
    icon: '🚀',
    gradient: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Docker', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', emoji: '🐳', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'Kubernetes', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', emoji: '☸️', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'FastAPI', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', emoji: '⚡', color: 'bg-teal-600', textColor: 'text-white' },
      { name: 'Streamlit', iconUrl: 'https://streamlit.io/images/brand/streamlit-mark-color.svg', emoji: '🎈', color: 'bg-red-500', textColor: 'text-white' },
      { name: 'MLflow', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/MLflow_logo.png', emoji: '📈', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'GitHub Actions', iconUrl: 'https://avatars.githubusercontent.com/u/44036562?s=200&v=4', emoji: '⚙️', color: 'bg-gray-800', textColor: 'text-white' },
    ],
  },
  {
    title: 'Cloud Platforms',
    icon: '☁️',
    gradient: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'AWS', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', emoji: '☁️', color: 'bg-orange-600', textColor: 'text-white' },
      { name: 'Azure', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', emoji: '☁️', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'GCP', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', emoji: '☁️', color: 'bg-red-600', textColor: 'text-white' },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: '💾',
    gradient: 'from-teal-500 to-cyan-500',
    skills: [
      { name: 'PostgreSQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', emoji: '🐘', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'MongoDB', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', emoji: '🍃', color: 'bg-green-600', textColor: 'text-white' },
      { name: 'MySQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', emoji: '🐬', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'Redis', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', emoji: '🔴', color: 'bg-red-600', textColor: 'text-white' },
      { name: 'Snowflake', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Snowflake_Logo.svg', emoji: '❄️', color: 'bg-cyan-600', textColor: 'text-white' },
    ],
  },
  {
    title: 'Programming Languages',
    icon: '💻',
    gradient: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'Python', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', emoji: '🐍', color: 'bg-blue-600', textColor: 'text-white' },
      { name: 'R', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg', emoji: '📊', color: 'bg-blue-500', textColor: 'text-white' },
      { name: 'TypeScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', emoji: '📘', color: 'bg-blue-700', textColor: 'text-white' },
      { name: 'JavaScript', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', emoji: '📜', color: 'bg-yellow-500', textColor: 'text-gray-900' },
      { name: 'SQL', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', emoji: '🗄️', color: 'bg-blue-800', textColor: 'text-white' },
    ],
  },
];
