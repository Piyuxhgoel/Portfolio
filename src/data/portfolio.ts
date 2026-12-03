export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: "house-price" | "student-performance" | "cnn-vision";
  title: string;
  subtitle: string;
  category: "Machine Learning" | "Deep Learning";
  year: string;
  summary: string;
  problem: string;
  approach: string[];
  metrics: ProjectMetric[];
  tags: string[];
  githubUrl: string;
}

export interface StackItem {
  id: string;
  name: string;
  category: "Core Language" | "Data & Visualization" | "AI & Modeling";
  level: string;
  description: string;
  highlights: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Piyuxh Goel",
  fullName: "PIYUXH GOEL",
  initials: "PG",
  role: "ML & Data Science Engineer",
  siteLabel: "piyuxhgoel.portfolio",
  availability: "Open to ML / Data Science Roles & Collaborations",
  headline:
    "Turning raw tabular & visual data into calibrated, interpretable predictive models.",
  heroSummary:
    "I build end-to-end machine learning pipelines, statistical data visualizations, and convolutional neural networks using Python, NumPy, Pandas, Matplotlib, Seaborn, and Deep Learning.",
  email: "piyuxh.goel@example.com",
  github: "https://github.com/piyuxhgoel",
  linkedin: "https://linkedin.com/in/piyuxhgoel",
  kaggle: "https://kaggle.com/piyuxhgoel",
};

export const ABOUT_HIGHLIGHTS = [
  {
    number: "01",
    title: "Exploratory Data Analysis",
    description:
      "Cleaning real-world datasets with Pandas and NumPy, uncovering distributions, correlations, and anomalies through Seaborn and Matplotlib visuals.",
  },
  {
    number: "02",
    title: "Machine Learning Pipelines",
    description:
      "Engineering domain-aware features and training calibrated regression, tree ensemble, and classification models with disciplined cross-validation.",
  },
  {
    number: "03",
    title: "Deep Learning & CNNs",
    description:
      "Architecting convolutional neural networks with image augmentation, batch normalization, and regularized training loops for visual recognition.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "house-price",
    slug: "house-price",
    title: "House Price Prediction",
    subtitle: "Multi-Feature Regression & Property Valuation",
    category: "Machine Learning",
    year: "2026",
    summary:
      "End-to-end regression pipeline predicting residential property prices from structural, spatial, and neighborhood features with residual diagnostics.",
    problem:
      "Raw housing records contained skewed price distributions, missing lot attributes, and strong non-linear interactions between square footage, build quality, and neighborhood tiers.",
    approach: [
      "Performed distribution profiling and correlation heatmaps using Pandas, Matplotlib, and Seaborn to isolate high-leverage predictors.",
      "Applied log-transformation to right-skewed sale prices, median/mode imputation, and ordinal + one-hot encoding for property grades.",
      "Engineered composite features (total living area, property age at sale, bath-to-bedroom ratio) and benchmarked Ridge, Random Forest, and Gradient Boosting.",
    ],
    metrics: [
      { label: "R² Score", value: "0.91" },
      { label: "CV RMSE", value: "0.128" },
      { label: "Features", value: "14+" },
    ],
    tags: ["Python", "Pandas", "NumPy", "Seaborn", "Machine Learning"],
    githubUrl: "https://github.com/piyush/house-price-prediction",
  },
  {
    id: "student-performance",
    slug: "student-performance",
    title: "Student Performance Prediction",
    subtitle: "Academic Outcome Forecasting & Behavioral EDA",
    category: "Machine Learning",
    year: "2026",
    summary:
      "Predictive analytics and exploratory study quantifying how study hours, attendance, and prior scores influence final academic performance.",
    problem:
      "Educators needed early identification of at-risk students along with interpretable insights into which behavioral factors drive measurable score improvements.",
    approach: [
      "Built multi-panel Seaborn violin, pair, and distribution plots to compare score trajectories across preparation levels and attendance brackets.",
      "Standardized numerical predictors with NumPy pipelines and evaluated Linear Regression, Random Forest, and Gradient Boosted models.",
      "Extracted feature importance rankings so predictions remain transparent and actionable.",
    ],
    metrics: [
      { label: "Accuracy", value: "93.4%" },
      { label: "F1-Score", value: "0.92" },
      { label: "Predictors", value: "8" },
    ],
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Machine Learning"],
    githubUrl: "https://github.com/piyush/student-performance-prediction",
  },
  {
    id: "cnn-vision",
    slug: "cnn-vision",
    title: "CNN Image Classification",
    subtitle: "Convolutional Neural Network for Visual Recognition",
    category: "Deep Learning",
    year: "2026",
    summary:
      "Custom multi-block Convolutional Neural Network trained with image augmentation, batch normalization, and learning-rate scheduling.",
    problem:
      "Classifying multi-class images under lighting shifts and orientation variance without overfitting early convolutional feature maps.",
    approach: [
      "Normalized image tensors with NumPy preprocessing and constructed an augmentation pipeline (random flips, rotations, and zoom).",
      "Designed stacked Conv2D + BatchNorm + ReLU + MaxPooling blocks followed by Dropout regularization and dense softmax classification.",
      "Plotted epoch-by-epoch training vs. validation loss/accuracy curves and confusion matrices in Matplotlib to diagnose class-level errors.",
    ],
    metrics: [
      { label: "Val Accuracy", value: "94.8%" },
      { label: "Conv Blocks", value: "4" },
      { label: "Epochs", value: "30" },
    ],
    tags: ["Python", "Deep Learning", "CNN", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/piyush/cnn-image-classification",
  },
];

export const STACK_ITEMS: StackItem[] = [
  {
    id: "python",
    name: "Python",
    category: "Core Language",
    level: "Primary",
    description:
      "Clean, modular scripting for data ingestion, reproducible ML experiments, and model evaluation pipelines.",
    highlights: ["Modular pipelines", "Clean helpers", "Jupyter & CLI"],
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Vectorized numerical computing, matrix transformations, broadcasting, and high-speed array operations.",
    highlights: ["Vectorized math", "Linear algebra", "Tensor prep"],
  },
  {
    id: "pandas",
    name: "Pandas",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Structured tabular data wrangling, missing-value handling, aggregations, and feature engineering.",
    highlights: ["Data cleaning", "Feature transforms", "Groupby EDA"],
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Custom diagnostic plots, residual visualizations, confusion matrices, and training loss/accuracy curves.",
    highlights: ["Training curves", "Subplots", "Annotations"],
  },
  {
    id: "seaborn",
    name: "Seaborn",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Statistical exploratory data analysis with correlation heatmaps, violin plots, pairplots, and distributions.",
    highlights: ["Heatmaps", "Distributions", "Multivariate EDA"],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI & Modeling",
    level: "Specialization",
    description:
      "Supervised regression, classification, ensemble trees, cross-validation, and hyperparameter tuning.",
    highlights: ["Regression & Trees", "Cross-validation", "Feature importance"],
  },
  {
    id: "deep-learning",
    name: "Deep Learning",
    category: "AI & Modeling",
    level: "Specialization",
    description:
      "Designing and training convolutional neural networks with augmentation, BatchNorm, and dropout regularization.",
    highlights: ["CNNs & Vision", "BatchNorm & Dropout", "Loss diagnostics"],
  },
];
