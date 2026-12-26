export const projects = [
  {
    id: 1,
    title: "Kitab — Notebook Pro",
    category: "Web Development",
    featured: true,
    description: "Offline-first notebook app with local saves and cloud sync — published to the Play Store & Web (Capacitor + SQLite + Supabase). Syncs across devices with working offline mode.",
    tech: ["React", "Capacitor", "Supabase", "SQLite"],
    link: "",
    github: "https://github.com/reck07/kitab",
  },
  {
    id: 2,
    title: "Smart Farming — Crop Recommendation",
    category: "AI & Automation",
    featured: true,
    description: "Predicts the optimal crop from soil chemistry; 99.3% accuracy (437/440) on the held-out 20% split of the 2,200-row dataset via a Flask REST API.",
    tech: ["Python", "Scikit-learn", "Flask", "Joblib"],
    link: "",
    github: "https://github.com/reck07/Crop_recommendation_System",
  },
  {
    id: 3,
    title: "AI-Powered Data Entry Agent",
    category: "AI & Automation",
    description: "Speech-to-text pipeline with grammar correction that turns audio into cleaned, structured Excel — cutting manual data-entry time from hours to minutes.",
    tech: ["Python", "SpeechRecognition", "Pandas", "Streamlit"],
    link: "",
    github: "https://github.com/reck07/AI-Powered-Data-Entry-Agent",
  },
  {
    id: 4,
    title: "NSE Stock Analysis",
    category: "AI & Automation",
    description: "Detects late-session volume spikes and compares price with the 30-min VWAP.",
    tech: ["Python", "yfinance", "Pandas"],
    link: "",
    github: "https://github.com/reck07/Nse-stock-analysis",
  },
  {
    id: 5,
    title: "Pantech Marine Services",
    category: "Web Development",
    description: "Responsive SPA for marine logistics, backed by a REST API with 10+ endpoints.",
    tech: ["React", "TypeScript", "Vite", "Tailwind"],
    link: "https://pantech-marine.vercel.app/",
    github: "https://github.com/reck07/PANTECH_MARINE",
  },
  {
    id: 6,
    title: "Flask Photo Gallery",
    category: "Web Development",
    description: "Dynamic gallery driven by JSON metadata — new images appear with zero HTML edits; lightweight Jinja2 + Python pipeline.",
    tech: ["Python", "Flask", "Jinja2"],
    link: "",
    github: "https://github.com/reck07/photo-gallery",
  },
];

export const missionStatement =
  "I build simple tools for real problems — not just projects for a portfolio.";

export const professionalDevelopment = [
  "Cloud and AI workshops focused on production deployment patterns.",
  "Hands-on job simulations in solution architecture and data analytics.",
  "Continuous upskilling through GitHub tooling and modern engineering workflows.",
];

export const skills = {
  languages: ["Python", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3", "TypeScript"],
  backend: ["Node.js", "Flask", "REST APIs", "JWT Auth", "SQLAlchemy"],
  frontend: ["React", "Vite", "Capacitor", "Responsive Design"],
  databases: ["SQLite", "MySQL", "Supabase", "LocalStorage"],
  "AI/ML": ["Scikit-learn", "Pandas", "NumPy", "Joblib", "Tesseract OCR", "yfinance"],
  "Cloud & Tools": ["Git", "Vercel", "Docker (Basic)", "Jupyter"],
};

export const coreStrengths = [
  "Systematic Problem Solving & Algorithm Design",
  "Backend & REST API Development",
  "ML Model Building & Automation (OCR, Prediction)",
  "Building Scalable, Production-Ready Applications",
  "Performance Tuning & Code Optimization",
];

export const testimonials = [
  {
    text: "Testimonials will be added once real names and roles are available.",
    author: ""
  }
];

export const experience = [
  {
    role: "Analyst",
    company: "eClerx Services Ltd.",
    duration: "2026 – Present",
    location: "Mumbai, India",
    description: "Clean and validate data for reporting; build Excel and Power BI reports and MIS updates."
  },
  {
    role: "Intern",
    company: "Rooman Technologies",
    duration: "March 2024 - November 2024",
    location: "Karnataka, India",
    description: "Engineered and deployed scalable cloud applications using IBM technologies. Collaborated within cross-functional teams to optimize cloud solutions, ensuring 99.9% availability and high performance."
  },
  {
    role: "Intern",
    company: "Government Tool Room and Training Centre",
    duration: "November 2023 - January 2024",
    location: "Karnataka, India",
    description: "Designed and implemented IoT-based automation workflows. Integrated real-time sensor data streams to monitor system health, improving operational efficiency by 15%."
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering - BE, Computer Science",
    school: "P D A College of Engineering, Gulbarga",
    year: "Feb 2022 - June 2025"
  },
  {
    degree: "Pre-University Course (PUC) - Science",
    school: "Al Sharay College",
    year: "2020 - 2021"
  }
];

export const certifications = [
  "Practical GitHub Copilot",
  "Practical GitHub Code Search",
  "AWS APAC - Solutions Architecture Job Simulation",
  "KPMG AU - Data Analytics Job Simulation",
  "Deloitte Australia - Data Analytics Job Simulation"
];
