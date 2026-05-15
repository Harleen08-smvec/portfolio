/* ============================================
   RESUME DATA - Harleen Kaur
   All content extracted from actual resume.
   Edit this file to update portfolio content.
   ============================================ */

export const personalInfo = {
  name: "Harleen Kaur",
  role: "AI & Software Developer",
  tagline: "Building Intelligent Solutions with AI, Machine Learning & Computer Vision",
  email: "hkchadha9600@gmail.com",
  phone: "+91 6383631209",
  address: "Lawspet, Puducherry - 605008",
  linkedin: "https://linkedin.com/in/harleen-kaur-1a7823290",
  github: "https://github.com/Harleen08-smvec",
  leetcode: "https://leetcode.com/u/Harleen082005/",
  skillrack: "http://www.skillrack.com/profile/465098/f6fe159a886b3d58d061607515f85b4d0cdda427",
  // Typing animation titles — only real roles from resume
  typingTexts: [
    "AI & Software Developer",
    "Machine Learning Enthusiast",
    "Computer Vision Developer",
    "Hackathon Champion",
    "Open-CV Developer",
  ],
};

export const aboutSummary = `AI and Software Development enthusiast with hands-on experience in Machine Learning, Computer Vision, and Generative AI. Proficient in Python, Java, OpenCV, and FastAPI, with a proven track record of building real-world AI solutions through hackathons and internships. Passionate about applying AI-driven problem-solving to create impactful, innovative applications that tackle real-world challenges.`;

export const aboutHighlights = [
  {
    icon: "Brain",
    title: "AI-Driven Innovation",
    description: "Passionate about leveraging Artificial Intelligence, Generative AI, and Machine Learning to build intelligent solutions that solve real-world problems.",
  },
  {
    icon: "Code",
    title: "Full-Stack Problem Solver",
    description: "Experienced in designing end-to-end systems — from building ML models and APIs to crafting seamless user interfaces with modern frameworks.",
  },
  {
    icon: "Trophy",
    title: "Hackathon Champion",
    description: "Winner of Smart India Hackathon 2025 and LEO Summit Hack'26 — consistently delivering innovative solutions under high-pressure, time-constrained environments.",
  },
  {
    icon: "Rocket",
    title: "Real-World Impact",
    description: "Focused on transforming theoretical knowledge into production-ready applications — from flood prediction systems to AI-powered healthcare platforms.",
  },
];

export const skills = {
  "Programming Languages": [
    { name: "Java", level: 85, icon: "FaJava" },
    { name: "C", level: 75, icon: "SiC" },
    { name: "SQL", level: 80, icon: "SiMysql" },
    { name: "Python", level: 90, icon: "FaPython" },
  ],
  "AI & Machine Learning": [
    { name: "Agentic AI", level: 80, icon: "SiBrain" },
    { name: "Generative AI", level: 85, icon: "SiOpenai" },
    { name: "MCP", level: 75, icon: "SiProtocol" },
    { name: "Groq API", level: 78, icon: "SiApi" },
    { name: "Computer Vision", level: 85, icon: "SiOpencv" },
    { name: "Machine Learning", level: 85, icon: "SiScikitlearn" },
  ],
  "Frameworks & Tools": [
    { name: "FastAPI", level: 82, icon: "SiFastapi" },
    { name: "Streamlit", level: 80, icon: "SiStreamlit" },
    { name: "API Design", level: 78, icon: "SiSwagger" },
    { name: "OpenCV", level: 85, icon: "SiOpencv" },
  ],
  "Development Tools": [
    { name: "Google Colab", level: 85, icon: "SiGooglecolab" },
    { name: "VS Code", level: 90, icon: "SiVisualstudiocode" },
    { name: "Cursor", level: 80, icon: "SiCursor" },
    { name: "Antigravity", level: 82, icon: "SiRocket" },
    { name: "Git & GitHub", level: 85, icon: "FaGithub" },
  ],
};

export const projects = [
  {
    title: "HYDRA",
    subtitle: "AI-Driven Flash Flood Prediction & Early Warning System",
    description: "Developed an AI-based flood prediction system leveraging OpenCV, XGBoost, and Temporal Fusion Transformers for time series forecasting, significantly improving early warning accuracy for flash flood events.",
    techStack: ["Python", "OpenCV", "Machine Learning", "XGBoost", "Time Series Analysis"],
    features: [
      "Real-time flood prediction using AI models",
      "Time series forecasting with Temporal Fusion Transformers",
      "Computer vision-based water level analysis",
      "Improved early warning accuracy",
    ],
    github: "https://github.com/Dhanalakshmi246/HYDRA",
    color: "purple",
  },
  {
    title: "Phoenix Guardian",
    subtitle: "AI-Powered Clinical Documentation & Decision-Support Platform",
    description: "A full-stack healthcare platform combining AI agents, ML models, and post-quantum encryption to assist physicians with clinical documentation, decision support, and security monitoring — built with HIPAA compliance in mind.",
    techStack: ["AI Agents", "ML Models", "Post-Quantum Encryption", "Full-Stack", "HIPAA Compliance"],
    features: [
      "AI-driven clinical documentation assistance",
      "Intelligent decision support for physicians",
      "Post-quantum encryption for data security",
      "HIPAA-compliant architecture",
    ],
    github: "https://github.com/Sabarish-29/phoenix-guardian-v4",
    color: "cyan",
  },
  {
    title: "MCP Project Summarizer",
    subtitle: "AI-Based GitHub Repository Analyzer",
    description: "Built an AI-powered GitHub summarizer that analyzes repositories and generates concise, insightful summaries, reducing manual code review time by 60% through NLP-driven analysis.",
    techStack: ["Python", "NLP", "APIs", "GitHub API"],
    features: [
      "Automated repository analysis",
      "NLP-powered summary generation",
      "60% reduction in manual review time",
      "GitHub API integration",
    ],
    github: "https://github.com/Harleen08-smvec/MCP_Github_Summarizer",
    color: "pink",
  },
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    institution: "Sri Manakula Vinayagar Engineering College",
    period: "2023 – Present",
    details: "Currently pursuing third year with CGPA of 8.86 (till V semester)",
    type: "education",
  },
  {
    degree: "Higher Secondary (12th Standard)",
    institution: "Vivekanandha Higher Secondary School",
    period: "2022 – 2023",
    details: "Scored 90.5%",
    type: "education",
  },
];

export const internships = [
  {
    role: "Open-CV Developer",
    company: "Cube AI Solutions",
    period: "Present",
    description: "Working as an Open-CV Developer, building computer vision solutions and contributing to AI-powered projects at Cube AI.",
    type: "internship",
  },
  {
    role: "AI & Cloud Computing Intern",
    company: "AICTE (All India Council for Technical Education)",
    period: "Sep 2025 – Oct 2025",
    description: "Completed a 4-week internship on Artificial Intelligence and Cloud Computing in collaboration with AICTE, gaining hands-on experience with AI tools and cloud platforms.",
    type: "internship",
  },
];

export const achievements = [
  {
    title: "Winner — Smart India Hackathon (SIH) 2025",
    description: "Won the prestigious Smart India Hackathon in the Student Innovation category — Toys and Games.",
    icon: "Trophy",
    highlight: true,
  },
  {
    title: "Winner (1st Prize) — LEO Summit Hack'26",
    description: "Secured the championship at a 24-hour innovation challenge at Sri Sairam Engineering College, Chennai.",
    icon: "Medal",
    highlight: true,
  },
  {
    title: "ICT Academy YouthTalk 2025 Pre-Finalist",
    description: "Selected among Top 100 at Regional Level.",
    icon: "Star",
  },
  {
    title: "EY Techathon 2025 Pre-Finalist",
    description: "Recognized for an innovative Agentic AI solution.",
    icon: "Award",
  },
  {
    title: "Multiple Hackathon Participant & Coordinator",
    description: "Participated in Hackzion V2 (AMC Bangalore), Coordinated OxDay Hack-a-Day (SMVEC Puducherry), and Walmart Sparkathon.",
    icon: "Users",
  },
  {
    title: "Elite in NPTEL — Python for Data Science",
    description: "Received Elite certification in NPTEL's Python for Data Science course.",
    icon: "BookOpen",
  },
];

export const languages = ["English", "Hindi", "Punjabi", "Tamil"];

export const softSkills = [
  "Communication & Presentation",
  "Team Work",
  "Problem Solving & Critical Thinking",
  "Time Management",
];
