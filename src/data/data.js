export const ME = {
  name: "Sapana Dhami",
  title: "Data Scientist & ML Engineer",
  tagline: "I turn raw data into decisions — building pipelines, models, and interfaces that make insight actionable.",
  location: "Portugal",
  email: "sapanadhami111@gmail.com",
  github: "https://github.com/Sapanaa",
  linkedin: "https://linkedin.com",
  avatar: "sap.jpg",
  resume: "",
};

export const SKILLS = [
  { category: "Languages",  items: ["Python", "SQL", "R", "JavaScript"] },
  { category: "ML / AI",    items: ["Scikit-learn", "XGBoost", "Prophet", "NLP", "Pandas", "NumPy"] },
  { category: "Viz & BI",   items: ["Power BI", "DAX", "Streamlit", "Matplotlib", "Seaborn"] },
  { category: "MLOps",      items: ["Docker", "GitHub Actions", "AWS EC2", "ECR", "FastAPI", "MLflow"] },
];

export const EXPERIENCE = [
  {
    role: "Data Science and Software Engineering Intern", company: "Horario.co (TechForge Solutions)", period: "2024 – 2025",
    desc: "Implemented data preprocessing pipelines using Python (Pandas,NumPy) to clean and transform production datasets for analytics workflows.",
    tags: ["Python", "FastAPI", "AWS", "Docker"], current: true,
  },
];

export const PROJECTS = [
  {
    id: 1, layout: "network", title: "Network Security ML Pipeline", domain: "MLOps · Machine Learning",
    description: "End-to-end threat detection — ingestion, training, FastAPI serving, Dockerized and deployed on AWS via GitHub Actions CI/CD.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    accent: "#6366f1", tags: ["Python", "Docker", "AWS"],
  },
  {
    id: 2, layout: "bank", title: "Mitron Bank Analytics", domain: "Power BI · Finance",
    description: "Pilot analytics engagement analyzing 4,000 customers across five cities to guide Mitron Bank's new credit card launch strategy.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    accent: "#f59e0b", tags: ["Power BI", "DAX", "SQL"],
  },
  {
    id: 3, layout: "segment", title: "Customer Segmentation", domain: "Data Science · Retail",
    description: "Hybrid Prophet + XGBoost pipeline predicting SKU-level demand 12 weeks ahead, reducing overstock by 23%.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    accent: "#34d399", tags: ["ML/Clustering", "Business Strategy"],
  },
  {
    id: 4, layout: "recommend", title: "Movie Recomendation System", domain: "Data Science ",
    description: "Hybrid Prophet + XGBoost pipeline predicting SKU-level demand 12 weeks ahead, reducing overstock by 23%.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    accent: "#34d399", tags: ["Full Stack ML", "Streamlit", "NLP"],
  },
  {
    id: 5, layout: "rag", title: "RAG Car Manual Assistant", domain: "NLP · RAG",
    description: "Fully open-source Retrieval-Augmented Generation system for document-grounded Q&A over automotive manuals — zero hallucination, fully local, no proprietary APIs.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    accent: "#34d399", tags: ["RAG", "Python", "Open Source LLM"],
  },
];

export const T = {
  bg:       "#0c0a08",
  bgCard:   "#110f0c",
  bgElevated:"#161310",
  gold:     "#c9a84c",
  goldDim:  "#8a6f2e",
  goldPale: "#e8d5a3",
  cream:    "#f0e8d8",
  muted:    "#6b5f4e",
  mutedMid: "#4a3f30",
  border:   "rgba(201,168,76,0.12)",
  borderHover: "rgba(201,168,76,0.3)",
  white:    "#faf7f2",
};

export const EDUCATION = [
  {
    degree: "Master’s in Data Science and Advanced Analytics",
    specialization: "Data Science",
    institution: "NOVA Information Management School (NOVA IMS)",
    location: "Lisbon, Portugal",
    period: "2025",
    status: "completed",
    icon: "🎓",
    highlights: [
      "Developed an end-to-end machine learning pipeline for network intrusion detection as the final project",
      "Focused on applied machine learning, statistical modelling, and large-scale data analysis",
      "Hands-on coursework in Machine Learning, Deep Learning, Data Engineering, and Advanced Statistics",
      "Built practical ML solutions using Python, Scikit-learn, and real-world datasets"
    ],
    tags: ["Python", "Machine Learning", "Deep Learning", "Statistics", "Data Science"]
  },
  {
    degree: "Bachelor’s in Informatics Engineering",
    institution: "Polytechnic Institute of Bragança",
    location: "Bragança, Portugal",
    period: "2022 – 2025",
    status: "completed",
    icon: "📚",
    highlights: [
      "Strong foundation in Computer Science, Mathematics, and Software Development",
      "Completed projects involving algorithms, data structures, and database systems",
      "Participated in science and technology exhibitions presenting engineering solutions",
      "Built programming projects using Java, Python, and database technologies"
    ],
    tags: ["Computer Science", "Algorithms", "Mathematics", "Programming"]
  }
];