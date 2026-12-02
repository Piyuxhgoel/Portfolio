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
  demoUrl?: string;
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
  name: "Alex Morgan",
  initials: "AM",
  role: "Machine Learning & Data Science Engineer",
  availability: "Open to ML / Data Science Roles & Collaborations",
  headline:
    "Turning raw tabular & visual data into calibrated, interpretable predictive models.",
  heroSummary:
    "I design end-to-end machine learning pipelines, exploratory statistical visualizations, and convolutional neural networks using Python, NumPy, Pandas, and modern deep learning frameworks.",
  location: "Available Worldwide · Remote & On-site",
  email: "hello@alexmorgan.dev",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  kaggle: "https://kaggle.com/yourusername",
  xTwitter: "https://x.com/yourusername",
};

export const ABOUT_HIGHLIGHTS = [
  {
    number: "01",
    title: "Exploratory Data Rigor",
    description:
      "Cleaning noisy real-world datasets with Pandas and NumPy, uncovering distributions, multicollinearity, and outliers via Seaborn & Matplotlib before modeling.",
  },
  {
    number: "02",
    title: "Tabular & Classical ML",
    description:
      "Engineering domain-aware features and tuning regression, ensemble, and classification models with disciplined cross-validation and error analysis.",
  },
  {
    number: "03",
    title: "Deep Learning & Vision",
    description:
      "Building convolutional neural networks with augmentation, batch normalization, and regularized training loops for robust visual pattern recognition.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "house-price",
    slug: "house-price",
    title: "House Price Prediction",
    subtitle: "Multi-Feature Regression & Spatial Valuation Pipeline",
    category: "Machine Learning",
    year: "2026",
    summary:
      "End-to-end property valuation model predicting residential sale prices from structural, neighborhood, and temporal features with residual diagnostics.",
    problem:
      "Raw housing records contained skewed price distributions, missing lot attributes, and strong non-linear interactions between square footage, quality ratings, and neighborhood tiers.",
    approach: [
      "Performed distribution profiling and correlation heatmaps using Pandas, Matplotlib, and Seaborn to identify high-leverage predictors.",
      "Applied log-transformation to right-skewed sale prices, median/mode imputation, and one-hot + ordinal encoding for categorical property grades.",
      "Engineered composite features (total living area, property age at sale, bath-to-bedroom ratio) and benchmarked Ridge, Random Forest, and Gradient Boosting.",
    ],
    metrics: [
      { label: "R² Score", value: "0.91" },
      { label: "Cross-Val RMSE", value: "0.128" },
      { label: "Features Engineered", value: "14+" },
    ],
    tags: ["Python", "Pandas", "NumPy", "Seaborn", "Scikit-Learn"],
    githubUrl: "https://github.com/yourusername/house-price-prediction",
  },
  {
    id: "student-performance",
    slug: "student-performance",
    title: "Student Performance Analysis",
    subtitle: "Academic Outcome Forecasting & Behavioral EDA",
    category: "Machine Learning",
    year: "2026",
    summary:
      "Predictive analytics and exploratory study quantifying how study habits, attendance, and prior academic indicators impact final student scores.",
    problem:
      "Educators needed early identification of at-risk students along with interpretable insights into which behavioral factors actually drive score improvements.",
    approach: [
      "Built multi-panel Seaborn violin, pair, and correlation plots to compare score distributions across preparation levels and attendance brackets.",
      "Standardized numeric predictors with NumPy pipelines and evaluated Linear Regression, Random Forest, and Gradient Boosted classifiers.",
      "Extracted permutation feature importance rankings so model predictions remain transparent and actionable for academic advisors.",
    ],
    metrics: [
      { label: "Test Accuracy", value: "93.4%" },
      { label: "F1-Score", value: "0.92" },
      { label: "Key Predictors", value: "8" },
    ],
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Machine Learning"],
    githubUrl: "https://github.com/yourusername/student-performance-ml",
  },
  {
    id: "cnn-vision",
    slug: "cnn-vision",
    title: "CNN Image Classification",
    subtitle: "Convolutional Neural Network for Visual Recognition",
    category: "Deep Learning",
    year: "2026",
    summary:
      "Custom multi-block Convolutional Neural Network trained with real-time image augmentation, batch normalization, and learning-rate scheduling.",
    problem:
      "Classifying multi-class images under lighting shifts, rotation variance, and limited sample counts without overfitting early convolutional layers.",
    approach: [
      "Normalized tensor inputs with NumPy preprocessing and constructed an augmentation pipeline (random horizontal flips, shifts, and zoom).",
      "Designed stacked Conv2D + BatchNorm + ReLU + MaxPooling blocks followed by Dropout regularization and dense softmax classification.",
      "Plotted epoch-by-epoch training vs. validation loss/accuracy curves and confusion matrices in Matplotlib to diagnose class-level errors.",
    ],
    metrics: [
      { label: "Val Accuracy", value: "94.8%" },
      { label: "Conv Blocks", value: "4" },
      { label: "Epoch Convergence", value: "30" },
    ],
    tags: ["Python", "Deep Learning", "CNN", "NumPy", "Matplotlib"],
    githubUrl: "https://github.com/yourusername/cnn-image-classifier",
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
    highlights: ["Type-hinted pipelines", "OOP & functional helpers", "Jupyter & CLI workflows"],
  },
  {
    id: "numpy",
    name: "NumPy",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Vectorized numerical computation, matrix transformations, broadcasting, and array manipulation at scale.",
    highlights: ["Vectorized operations", "Linear algebra", "Tensor preprocessing"],
  },
  {
    id: "pandas",
    name: "Pandas",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Structured tabular wrangling, missing-value strategies, groupby aggregations, and feature engineering.",
    highlights: ["Data cleaning", "Feature transforms", "Time & category encoding"],
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Publication-ready custom charts, residual diagnostics, confusion matrices, and training loss/accuracy curves.",
    highlights: ["Multi-axis subplots", "Training curves", "Custom annotations"],
  },
  {
    id: "seaborn",
    name: "Seaborn",
    category: "Data & Visualization",
    level: "Core",
    description:
      "Statistical exploratory data analysis with correlation heatmaps, pairplots, KDEs, and distribution views.",
    highlights: ["Correlation heatmaps", "Violin & box plots", "Multivariate EDA"],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI & Modeling",
    level: "Specialization",
    description:
      "Supervised regression, classification, tree ensembles, cross-validation, and hyperparameter optimization.",
    highlights: ["Regression & Trees", "Cross-validation", "Feature importance"],
  },
  {
    id: "deep-learning",
    name: "Deep Learning",
    category: "AI & Modeling",
    level: "Specialization",
    description:
      "Designing and training neural architectures including CNNs with regularization, augmentation, and LR scheduling.",
    highlights: ["CNNs & Vision", "BatchNorm & Dropout", "Loss diagnostics"],
  },
];
