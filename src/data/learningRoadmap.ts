export type ProgressStatus = 'completed' | 'in-progress' | 'upcoming';

export interface LearningEntry {
  day: number;
  title: string;
  topics: string[];
  progress: ProgressStatus;
  date?: string;
  notes?: string;
}

export const learningRoadmap: LearningEntry[] = [
  {
    day: 1,
    title: "Getting Started",
    topics: [
      "Getting Started With VS Code",
      "Different Ways of Creating Virtual Environment",
      "Solve Conda Not Recognized Issue"
    ],
    progress: "completed",
    date: new Date().toISOString().split('T')[0],
    notes: "Today I started the 'Complete Data Science, Machine Learning, Deep Learning, NLP Bootcamp' by Krish Naik. I set up my development environment, installed VS Code, and learned how to manage virtual environments using Conda and venv. Resolving the Conda recognition issue was a great troubleshooting exercise."
  },
  {
    day: 2,
    title: "Python Basics",
    topics: [
      "Python Basics: Syntax and Semantics",
      "Variables in Python",
      "Basic Data Types in Python",
      "Operators in Python",
      "Exercises for basics"
    ],
    progress: "upcoming"
  },
  {
    day: 3,
    title: "Conditional Statements & Loops",
    topics: [
      "Conditional Statements (if, elif, else)",
      "Loops in Python",
      "Loops & conditionals practice"
    ],
    progress: "upcoming"
  },
  {
    day: 4,
    title: "Data Structures",
    topics: [
      "List and List Comprehension",
      "Tuples in Python",
      "Sets in Python",
      "Dictionaries in Python",
      "Real-World Use Cases of Lists"
    ],
    progress: "upcoming"
  },
  {
    day: 5,
    title: "Functions",
    topics: [
      "Getting Started with Functions",
      "Advanced Function Examples",
      "Lambda Functions",
      "Map, Filter Functions",
      "Function Assignments & Practice"
    ],
    progress: "upcoming"
  },
  {
    day: 6,
    title: "Modules & Packages",
    topics: [
      "Import Modules and Packages",
      "Standard Library Overview",
      "Packages Practice & Assignments"
    ],
    progress: "upcoming"
  },
  {
    day: 7,
    title: "File Handling",
    topics: [
      "File Operations in Python",
      "Working with File Paths",
      "File Handling Assignments"
    ],
    progress: "upcoming"
  },
  {
    day: 8,
    title: "Exception Handling",
    topics: [
      "Try, Except, Else, Finally Blocks",
      "Exception Handling Practice"
    ],
    progress: "upcoming"
  },
  {
    day: 9,
    title: "Object-Oriented Programming (OOP)",
    topics: [
      "Classes and Objects",
      "Inheritance, Polymorphism, Encapsulation, Abstraction",
      "Magic Methods & Operator Overloading",
      "Custom Exception Handling"
    ],
    progress: "upcoming"
  },
  {
    day: 10,
    title: "Advanced Python Concepts",
    topics: [
      "Iterators & Generators",
      "Function Copy, Closures, Decorators",
      "Advanced Python Practice"
    ],
    progress: "upcoming"
  },
  {
    day: 11,
    title: "Numpy & Pandas",
    topics: [
      "Numpy in Python",
      "Pandas: DataFrame and Series",
      "Data Manipulation with Pandas & Numpy",
      "Data Visualization with Matplotlib & Seaborn"
    ],
    progress: "upcoming"
  },
  {
    day: 12,
    title: "SQL & Logging",
    topics: [
      "CRUD Operations with SQLite3",
      "Logging Practical Implementation",
      "Logging with Multiple Loggers"
    ],
    progress: "upcoming"
  },
  {
    day: 13,
    title: "Multithreading & Multiprocessing",
    topics: [
      "Processes & Threads Overview",
      "Multithreading & Multiprocessing Implementation",
      "ThreadPool & ProcessPool",
      "Web Scraping with Multithreading"
    ],
    progress: "upcoming"
  },
  {
    day: 14,
    title: "Web Development",
    topics: [
      "Introduction to Flask Framework",
      "HTTP Verbs: GET & POST",
      "Dynamic URL & Jinja2 Template Engine",
      "Streamlit Web Apps & ML App Example"
    ],
    progress: "upcoming"
  },
  {
    day: 15,
    title: "Statistics",
    topics: [
      "Measure of Central Tendency & Dispersion",
      "Probability, PDF, PMF, CDF",
      "Probability Distributions",
      "Hypothesis Testing, P-value, Z-test, T-test, Chi-square, ANOVA"
    ],
    progress: "upcoming"
  },
  {
    day: 16,
    title: "Data Preprocessing",
    topics: [
      "Handling Missing Values & Imbalanced Data (SMOTE)",
      "Outliers Handling & Data Encoding",
      "EDA & Feature Engineering Projects"
    ],
    progress: "upcoming"
  },
  {
    day: 17,
    title: "Machine Learning",
    topics: [
      "Regression (Linear, Polynomial, Ridge, Lasso, ElasticNet)",
      "Classification (Logistic, SVM, KNN, Decision Trees, Random Forest, XGBoost)",
      "Unsupervised Learning (PCA, KMeans, DBSCAN)"
    ],
    progress: "upcoming"
  },
  {
    day: 18,
    title: "MLOps & Deployment",
    topics: [
      "ML Project Structure, Logging & Exception Handling",
      "Model Trainer, Hyperparameter Tuning, Experiment Tracking with MLFlow",
      "Docker & GitHub Actions for Deployment"
    ],
    progress: "upcoming"
  },
  {
    day: 19,
    title: "Natural Language Processing (NLP)",
    topics: [
      "Tokenization, Preprocessing, Stemming, Lemmatization",
      "POS Tagging & Named Entity Recognition",
      "One Hot Encoding, Bag of Words, TF-IDF, Word2Vec"
    ],
    progress: "upcoming"
  },
  {
    day: 20,
    title: "Deep Learning",
    topics: [
      "Artificial Neural Networks (ANN) & CNN",
      "Recurrent Neural Networks (RNN), LSTM & GRU",
      "Transformers, Attention Mechanism"
    ],
    progress: "upcoming"
  }
];
