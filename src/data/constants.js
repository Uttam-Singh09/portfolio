export const personalInfo = {
  name: "Uttam Kumar",
  title: "Full Stack Developer",
  subtitle: "CS Engineering Student | Problem Solver | Tech Enthusiast",
  email: "uksingh.aps@gmail.com",
  phone: "+91 7898127009",
  location: "Bhopal, Madhya Pradesh, India",
  linkedin: "https://www.linkedin.com/in/uttam-kumar26/",
  github: "https://github.com/Uttam-Singh09",
};

export const education = [
  {
    institution: "Oriental Institute of Science and Technology, Bhopal",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    grade: "CGPA: 7.54/10",
    period: "Oct 2022 – Jun 2026",
    icon: "🎓",
  },
  {
    institution: "Kendriya Vidyalaya, Bhopal (CBSE Board)",
    degree: "Higher Secondary School, Class XII",
    grade: "Percentage: 76.2%",
    period: "Apr 2020 – Mar 2021",
    icon: "🏫",
  },
  {
    institution: "Army Public School, Bhopal (CBSE Board)",
    degree: "Secondary School, Class X",
    period: "2018 – 2019",
    icon: "🏫",
  },
];

export const skills = {
  "Programming Languages": {
    items: ["Java", "JavaScript"],
    icon: "💻",
    color: "#6366f1",
  },
  "Web Technologies": {
    items: ["HTML5", "CSS3", "Bootstrap", "Node.js", "Express.js"],
    icon: "🌐",
    color: "#8b5cf6",
  },
  "Backend & APIs": {
    items: ["RESTful APIs", "JWT Authentication"],
    icon: "⚙️",
    color: "#ec4899",
  },
  Databases: {
    items: ["MySQL", "MongoDB"],
    icon: "🗄️",
    color: "#f59e0b",
  },
  "Tools & Platforms": {
    items: ["Git", "GitHub", "Visual Studio Code"],
    icon: "🛠️",
    color: "#10b981",
  },
  "Core Concepts": {
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "SQL",
      "Computer Networks",
    ],
    icon: "🧠",
    color: "#06b6d4",
  },
};

export const projects = [
  {
    title: "NextGen Learning",
    subtitle: "Virtual AI Tutor",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Weaviate",
      "RAG",
      "Google Gemini",
      "Docker",
    ],
    description: [
      "Developed an AI-powered tutoring system using Retrieval-Augmented Generation (RAG) architecture for real-time query resolution.",
      "Integrated Weaviate vector database for semantic search and efficient content retrieval.",
      "Utilized Google Gemini API for context-aware response generation and dynamic prompt handling.",
      "Designed a responsive frontend using HTML, CSS, and JavaScript ensuring cross-browser compatibility.",
      "Containerized the application using Docker for streamlined deployment and environment consistency.",
    ],
    color: "#6366f1",
    icon: "🤖",
    image: "/nextgen.svg",
    github: "https://github.com/Uttam-Singh09/Virtual-AI-Tutor",
    live: "#",
  },
  {
    title: "Foodingo",
    subtitle: "Online Food Ordering Platform",
    techStack: ["React", "Spring Boot", "MongoDB", "Razorpay", "JWT"],
    description: [
      "Developed a full-stack web application using React.js for frontend and Spring Boot for backend services.",
      "Designed and implemented RESTful APIs for user management, order processing, and menu operations.",
      "Integrated MongoDB for data persistence and optimized database queries for improved performance.",
      "Implemented JWT-based authentication and authorization for secure session management.",
      "Integrated Razorpay payment gateway for secure online transactions.",
    ],
    color: "#ec4899",
    icon: "🍔",
    image: "/image.png",
    github: "https://github.com/Uttam-Singh09/foodingo",
    live: "https://foodingo.uttam.me",
  },
  {
    title: "Schedulify",
    subtitle: "CPU Scheduling Algorithms Visualizer",
    techStack: ["HTML", "CSS", "JavaScript"],
    description: [
      "Built an interactive web-based simulator to demonstrate CPU scheduling algorithms including FCFS, SJF, Priority, and Round Robin.",
      "Implemented dynamic Gantt chart visualization and real-time process state tracking.",
      "Applied core Operating System concepts including scheduling policies, process management, and time-sharing mechanisms.",
      "Developed algorithm-specific modules to compute waiting time, turnaround time, and response time.",
    ],
    color: "#f59e0b",
    icon: "📊",
    image: "/schedulify.svg",
    github: "https://github.com/Uttam-Singh09/schedulify",
    live: "#",
  },
];

export const certifications = [
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    date: "October 2024",
    icon: "☕",
    color: "#6366f1",
  },
  {
    title: "Structured Query Language (SQL)",
    issuer: "Coursera, Offered by University of California, Davis",
    date: "December 2024",
    icon: "📊",
    color: "#ec4899",
  },
  {
    title: "Database Management System",
    issuer: "NPTEL",
    date: "March 2025",
    icon: "🗄️",
    color: "#10b981",
  },
];

export const navLinks = [
  { name: "Home", to: "hero" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Education", to: "education" },
  { name: "Certs", to: "certifications" },
  { name: "Contact", to: "contact" },
];
