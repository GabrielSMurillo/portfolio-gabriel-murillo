'use client';

import { useState } from 'react';
import Image from 'next/image';

interface TechIconProps {
  src: string;
  alt: string;
  fallbackEmoji?: string;
  size?: number;
  className?: string;
}

// Emoji mapping for common technologies
const emojiMap: Record<string, string> = {
  'Python': '🐍',
  'R': '📊',
  'TensorFlow': '🧠',
  'PyTorch': '🔥',
  'Scikit-learn': '🤖',
  'Pandas': '🐼',
  'NumPy': '🔢',
  'Jupyter': '📓',
  'Keras': '🧠',
  'XGBoost': '🚀',
  'Hugging Face': '🤗',
  'LangChain': '⛓️',
  'MLflow': '📈',
  'OpenCV': '👁️',
  'spaCy': '💬',
  'Excel': '📊',
  'SPSS': '📈',
  'Plotly': '📊',
  'Tableau': '📊',
  'Power BI': '⚡',
  'Matplotlib': '📈',
  'Seaborn': '🌊',
  'D3.js': '📊',
  'Docker': '🐳',
  'Kubernetes': '☸️',
  'AWS': '☁️',
  'Azure': '☁️',
  'GCP': '☁️',
  'GitHub Actions': '⚙️',
  'Airflow': '🌊',
  'PostgreSQL': '🐘',
  'MongoDB': '🍃',
  'MySQL': '🐬',
  'Redis': '🔴',
  'Snowflake': '❄️',
  'Elasticsearch': '🔍',
  'React': '⚛️',
  'Next.js': '▲',
  'TypeScript': '📘',
  'Tailwind CSS': '🎨',
  'FastAPI': '⚡',
  'Flask': '🌶️',
  'Streamlit': '🎈',
  'Apache Spark': '⚡',
  'Hadoop': '🐘',
  'Git': '📝',
  'GitHub': '🐙',
  'VS Code': '💻',
  'Linux': '🐧',
  'Anaconda': '🐍',
  'Transformers': '🤗',
  'BERT': '🤖',
  'GPT Models': '🤖',
  'Random Forest': '🌲',
  'SVM': '📐',
  'SciPy': '🔬',
  'SQL': '🗄️',
  'JavaScript': '📜',
  'MATLAB': '🔢',
};

export const TechIcon: React.FC<TechIconProps> = ({
  src,
  alt,
  fallbackEmoji,
  size = 20,
  className = '',
}) => {
  const [error, setError] = useState(false);
  const emoji = fallbackEmoji || emojiMap[alt] || '⚙️';

  if (error) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.8 }}
      >
        {emoji}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`object-contain ${className}`}
      onError={() => setError(true)}
      loading="lazy"
      unoptimized
    />
  );
};
