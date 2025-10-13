export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  problem: string;
  approach: string;
  results: string;
  techStack: string[];
  metrics: string[];
  githubUrl: string;
  demoUrl?: string;
  imageUrl: string;
  category: 'ml' | 'data-analysis' | 'visualization' | 'deployment';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'respiratory-classifier',
    title: 'Respiratory Disease Classification from Audio',
    description: 'Deep learning model using CNNs to classify respiratory sounds with 91% F1-score for early diagnosis support.',
    detailedDescription: 'A comprehensive machine learning system that analyzes respiratory audio recordings to detect and classify various respiratory diseases. The system processes audio signals using advanced signal processing techniques and applies convolutional neural networks to identify patterns indicative of different respiratory conditions.',
    problem: 'Early diagnosis of respiratory diseases is crucial for effective treatment, but requires specialized medical expertise and equipment. Automated analysis of respiratory sounds can provide initial screening and support clinical decision-making.',
    approach: 'Developed a CNN-based model using PyTorch that processes audio spectrograms. Applied data augmentation techniques including time stretching, pitch shifting, and noise injection. Used librosa for audio preprocessing and feature extraction, creating mel-spectrograms as input to the neural network.',
    results: 'Achieved F1-Score of 0.91 across 8 disease classes with 95% overall accuracy. The model successfully distinguishes between normal breathing, crackles, wheezes, and various pathological conditions. Demonstrated robustness against background noise and recording variations.',
    techStack: ['PyTorch', 'librosa', 'CNN', 'Audio Processing', 'Python', 'NumPy', 'Matplotlib'],
    metrics: ['F1-Score: 0.91', 'Accuracy: 95%', '8 Disease Classes', 'CNN Architecture'],
    githubUrl: 'https://github.com/GabrielSMurillo/respiratory-sound-classifier',
    imageUrl: '/img/lungs.webp',
    category: 'ml',
    featured: true
  },
  {
    id: 'diabetic-retinopathy',
    title: 'Diabetic Retinopathy Detection with Transfer Learning',
    description: 'Computer vision model for automated screening of diabetic retinopathy from retinal images using transfer learning.',
    detailedDescription: 'An automated screening system for diabetic retinopathy, a leading cause of blindness. The model analyzes retinal fundus photographs to detect signs of diabetic retinopathy, enabling early intervention and treatment to prevent vision loss.',
    problem: 'Diabetic retinopathy screening requires specialized ophthalmologists and is resource-intensive. Many diabetic patients, especially in underserved areas, lack access to regular screening, leading to late diagnosis and irreversible vision damage.',
    approach: 'Implemented transfer learning using ResNet50 pre-trained on ImageNet, fine-tuned on a large dataset of retinal images. Applied data augmentation including rotation, flipping, and color jittering. Used Grad-CAM for model interpretability and to highlight regions of interest.',
    results: 'Achieved 88% accuracy on test set with strong sensitivity for detecting referable diabetic retinopathy. The model demonstrates consistent performance across diverse patient populations and image quality conditions.',
    techStack: ['TensorFlow', 'Keras', 'Transfer Learning', 'Computer Vision', 'OpenCV', 'PIL', 'Healthcare AI'],
    metrics: ['Accuracy: 88%', 'ResNet50 Backbone', '5-Class Classification', 'Grad-CAM Visualization'],
    githubUrl: 'https://github.com/GabrielSMurillo/diabetic-retinopathy-detection',
    imageUrl: '/img/eye.webp',
    category: 'ml',
    featured: true
  },
  {
    id: 'mlops-pipeline',
    title: 'End-to-End MLOps Pipeline for Model Deployment',
    description: 'Production-ready ML pipeline with containerization, API serving, experiment tracking, and monitoring.',
    detailedDescription: 'A comprehensive MLOps pipeline demonstrating best practices for deploying machine learning models to production. The system includes automated model training, versioning, deployment, and monitoring capabilities.',
    problem: 'Many ML projects fail to reach production due to challenges in deployment, monitoring, and maintenance. A robust MLOps pipeline is essential for delivering reliable ML services at scale.',
    approach: 'Built a complete pipeline using Docker for containerization, FastAPI for REST API development, and MLflow for experiment tracking. Implemented automated testing, CI/CD integration, and model monitoring with performance metrics and data drift detection.',
    results: 'Achieved sub-50ms inference latency with 99.9% uptime. The pipeline supports automated model retraining, A/B testing, and rollback capabilities. Successfully deployed multiple models with consistent performance.',
    techStack: ['Docker', 'FastAPI', 'MLflow', 'Python', 'REST API', 'GitHub Actions', 'Monitoring'],
    metrics: ['<50ms Latency', '99.9% Uptime', 'Automated Deployment', 'Model Versioning'],
    githubUrl: 'https://github.com/GabrielSMurillo/mlops-pipeline',
    imageUrl: '/img/logo.webp',
    category: 'deployment',
    featured: true
  },
  {
    id: 'malaria-forecasting',
    title: 'Epidemiological Time Series Forecasting',
    description: 'SARIMA model for predicting malaria case trends to aid public health planning and resource allocation.',
    detailedDescription: 'A time series forecasting system that predicts malaria incidence patterns to support public health decision-making. The model analyzes historical epidemiological data to forecast future disease trends, enabling proactive resource allocation and intervention planning.',
    problem: 'Malaria remains a significant public health challenge in many regions. Effective resource allocation and intervention timing require accurate predictions of disease incidence patterns.',
    approach: 'Developed SARIMA (Seasonal Autoregressive Integrated Moving Average) models using statsmodels. Conducted extensive exploratory data analysis to identify seasonal patterns and trends. Applied grid search for hyperparameter optimization and cross-validation for model selection.',
    results: 'Achieved Mean Absolute Percentage Error (MAPE) below 15% for 12-week forecast horizon. The model successfully captures seasonal patterns and provides reliable predictions for public health planning.',
    techStack: ['Python', 'statsmodels', 'SARIMA', 'Pandas', 'Time Series Analysis', 'Matplotlib', 'Seaborn'],
    metrics: ['MAPE <15%', '12-Week Forecast', 'Seasonal Patterns', 'Statistical Modeling'],
    githubUrl: 'https://github.com/GabrielSMurillo/malaria-forecasting',
    imageUrl: '/img/malaria.webp',
    category: 'data-analysis',
    featured: true
  },
  {
    id: 'spacex-landing',
    title: 'SpaceX Falcon 9 Landing Success Prediction',
    description: 'Classification model predicting successful rocket landings using XGBoost with comprehensive feature engineering.',
    detailedDescription: 'A machine learning model that predicts the success of SpaceX Falcon 9 rocket landings based on launch parameters and historical data. The project demonstrates advanced feature engineering and ensemble modeling techniques.',
    problem: 'Rocket reusability is critical for reducing space launch costs. Predicting landing success helps optimize launch parameters and improve recovery operations.',
    approach: 'Performed extensive exploratory data analysis on SpaceX launch history. Engineered features including launch site characteristics, payload properties, and orbital parameters. Used XGBoost with hyperparameter tuning via cross-validation. Applied feature importance analysis and SHAP values for model interpretation.',
    results: 'Achieved F1-Score of 0.88 with 90% precision on test set. The model identifies key factors influencing landing success and provides actionable insights for mission planning.',
    techStack: ['XGBoost', 'scikit-learn', 'Feature Engineering', 'Pandas', 'EDA', 'SHAP', 'Python'],
    metrics: ['F1-Score: 0.88', 'Precision: 90%', 'Feature Engineering', 'Model Interpretability'],
    githubUrl: 'https://github.com/GabrielSMurillo/spacex-landing-prediction',
    imageUrl: '/img/logo.webp',
    category: 'data-analysis',
    featured: true
  }
];

export const getProjectsByCategory = (category?: string) => {
  if (!category) return projects;
  return projects.filter(project => project.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getProjectById = (id: string) => {
  return projects.find(project => project.id === id);
};