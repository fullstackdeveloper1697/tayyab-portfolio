// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Muhammad Tayyab",
  firstName: "Tayyab",
  role: "Full Stack Developer",
  location: "Taxila, Pakistan",
  email: "fullstackdeveloper1697@gmail.com",
  phone: "+92 315 719 9558",
  phoneHref: "tel:+923157199558",
  resume: "/Muhammad_Tayyab_Resume.pdf",
  photo: "/profile.jpg", // drop your photo into /public/profile.jpg
  intro:
    "I build scalable, production-ready web apps with React, Next.js, Node.js and TypeScript, based in Taxila, Pakistan.",
  socials: {
    linkedin: "https://www.linkedin.com/in/muhammad-tayyab1697/",
    github: "https://github.com/fullstackdeveloper1697",
    x: "https://x.com/mtayyab1697",
  },
};

export const counters = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 9, suffix: "+", label: "Projects shipped" },
];

export const companies = [
  "Margalla Heavy Industries",
  "Affability Production",
  "Inbox Business Technologies",
  "Samsung Innovation Campus",
  "Institute of Emerging Careers",
  "Zynex Solutions",
];

export const about = {
  title: "Building web apps with clarity, scalability, and production-ready code",
  paragraphs: [
    "I'm a Full Stack Developer with 3+ years of professional experience building responsive front-end interfaces, RESTful APIs, authentication systems and database-driven applications with MongoDB, PostgreSQL, Firebase and SQL.",
    "I also integrate AI/ML capabilities — LLMs, AI APIs and automation workflows with TensorFlow and Scikit-learn — and ship with AWS, Docker, CI/CD and GitHub Actions, always focused on clean architecture and performance.",
  ],
};

export const credentials = [
  { name: "DevOps Engineer", issuer: "Zynex Solutions", year: "2026" },
  { name: "Full Stack Developer", issuer: "Zynex Solutions", year: "2026" },
  { name: "Frontend Development Bootcamp", issuer: "Institute of Emerging Careers", year: "2026" },
  { name: "Artificial Intelligence Bootcamp", issuer: "Samsung Innovation Campus", year: "2025" },
  { name: "BS Computer Science", issuer: "International Islamic University Islamabad", year: "2019" },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  place: string;
  description: string;
  kind: "work" | "edu";
};

export const timeline: TimelineItem[] = [
  {
    period: "Oct 2025 - Now",
    title: "Full Stack Developer",
    org: "Margalla Heavy Industries Limited",
    place: "Taxila, PK",
    description:
      "Building scalable full-stack applications with React.js, Next.js, Node.js and TypeScript for enterprise workflows — RESTful APIs, SQL/NoSQL integrations and third-party API integrations in an Agile team.",
    kind: "work",
  },
  {
    period: "Jan 2023 - Sep 2025",
    title: "Frontend Developer",
    org: "Affability Production",
    place: "Rawalpindi, PK",
    description:
      "Built responsive web apps with React.js and Node.js, backend APIs with authentication, clean UIs in Tailwind CSS and Bootstrap, and reusable, performance-optimized React components.",
    kind: "work",
  },
  {
    period: "Oct 2019 - Apr 2022",
    title: "Technical Consultant",
    org: "Inbox Business Technologies Pvt. Ltd.",
    place: "Rawalpindi, PK",
    description:
      "Developed database-driven ERP modules and reporting systems, optimized database performance, contributed 50,000+ lines of code to an established codebase via Git, and supported enterprise applications through debugging, integrations and enhancements.",
    kind: "work",
  },
  {
    period: "2025 - 2026",
    title: "Frontend Development Bootcamp",
    org: "Institute of Emerging Careers",
    place: "Nov 2025 – Apr 2026",
    description: "Intensive, project-based training in modern frontend engineering with React, Next.js and TypeScript.",
    kind: "edu",
  },
  {
    period: "2024 - 2025",
    title: "Artificial Intelligence Bootcamp",
    org: "Samsung Innovation Campus",
    place: "Oct 2024 – Jan 2025",
    description: "Hands-on machine learning and deep learning — CNNs, transfer learning and model evaluation.",
    kind: "edu",
  },
  {
    period: "2015 - 2019",
    title: "BS Computer Science",
    org: "International Islamic University Islamabad",
    place: "Sept 2015 – Aug 2019",
    description: "Foundations in software engineering, databases, algorithms and computer systems.",
    kind: "edu",
  },
];

export type Project = {
  name: string;
  short: string;
  description: string;
  year: string;
  role: string;
  tags: string[];
  code?: string;
  live?: string;
  // visual theme for the generated cover
  accent: string;
  bg: string;
  word: string;
};

export const projects: Project[] = [
  {
    name: "Liquid Agency Website",
    short: "Creative agency website",
    description:
      "A modern, multi-page creative agency website with advanced animations, smooth scrolling, WebGL-based 3D visual effects, dynamic case-study pages and accessibility features.",
    year: "2026",
    role: "Frontend Developer",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "WebGL"],
    code: "https://github.com/fullstackdeveloper1697/liquid-agency-website",
    live: "https://liquid-agency-website.vercel.app/",
    accent: "#5EEAD4",
    bg: "linear-gradient(135deg,#041a1d 0%,#0b3a3f 55%,#05090c 100%)",
    word: "LIQUID",
  },
  {
    name: "Maxfive Website UI",
    short: "Bilingual website interface",
    description:
      "A responsive website interface with an interactive Explore page of dynamic content tiles and category filtering, bilingual German/English support and reusable components.",
    year: "2026",
    role: "Frontend Developer",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    live: "https://maxfive-nextjs-ui.vercel.app/",
    accent: "#F472B6",
    bg: "linear-gradient(135deg,#1f0a17 0%,#3d1230 60%,#0d0509 100%)",
    word: "MAXFIVE",
  },
  {
    name: "CodeAviationist",
    short: "Aviation news & media platform",
    description:
      "A modern, responsive aviation news and media platform with reusable components, dynamic content layouts, responsive navigation, interactive UI elements and a performance-focused frontend architecture.",
    year: "2025",
    role: "Frontend Developer",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    code: "https://github.com/mtayyab9558/aviationist",
    live: "https://aviationist.vercel.app/",
    accent: "#7CC4FF",
    bg: "linear-gradient(135deg,#0b1626 0%,#10263f 55%,#0a0f18 100%)",
    word: "AVIATIONIST",
  },
  {
    name: "Velora Fashion Store",
    short: "E-commerce frontend",
    description:
      "A modern e-commerce frontend with scalable component architecture, Redux Toolkit cart and product state, and REST API integration for dynamic product listings and real-time interactions.",
    year: "2025",
    role: "Frontend Developer",
    tags: ["React.js", "Vite", "Redux Toolkit", "Tailwind CSS", "REST API"],
    code: "https://github.com/mtayyab9558/velora-fashion-store",
    live: "https://velora-fashion-store.vercel.app/",
    accent: "#E8D5B5",
    bg: "linear-gradient(135deg,#f3eee6 0%,#e7dccb 100%)",
    word: "VELORA",
  },
  {
    name: "Pickbazar E-Commerce",
    short: "Complete e-commerce interface",
    description:
      "Reusable, scalable UI components for a complete e-commerce interface with Redux Toolkit state and real-time REST data fetching.",
    year: "2024",
    role: "Frontend Developer",
    tags: ["React.js", "Redux Toolkit", "Tailwind CSS"],
    code: "https://github.com/mtayyab9558/Pickbazar_Ecommerce",
    live: "https://pickbazar-ecommerce.vercel.app/",
    accent: "#00DE51",
    bg: "linear-gradient(135deg,#06281a 0%,#0c3b26 60%,#08140f 100%)",
    word: "PICKBAZAR",
  },
  {
    name: "Weather Application",
    short: "Real-time weather app",
    description:
      "A responsive weather app pulling real-time temperature, humidity and conditions from external APIs via Axios, with an intuitive Material UI design.",
    year: "2024",
    role: "Frontend Developer",
    tags: ["React.js", "Redux Toolkit", "Axios", "Material UI"],
    code: "https://github.com/mtayyab9558/weather-app",
    live: "https://weather-app-delta-seven-38.vercel.app/",
    accent: "#FFC857",
    bg: "linear-gradient(160deg,#1d2a5b 0%,#3b5bb5 60%,#f59e0b 140%)",
    word: "WEATHER",
  },
  {
    name: "Smart Shopping",
    short: "Web & Android e-commerce",
    description:
      "A full-stack e-commerce system with authentication, PHP + Firebase real-time data, and both web and Android interfaces.",
    year: "2019",
    role: "Full Stack Developer",
    tags: ["HTML", "CSS", "PHP", "Firebase"],
    code: "https://github.com/mtayyab9558/Smart-Shopping-Website-with-Android-Application",
    accent: "#FF8A4C",
    bg: "linear-gradient(135deg,#2a1208 0%,#4a1e0b 60%,#160904 100%)",
    word: "SHOP",
  },
  {
    name: "Movie Recommender",
    short: "ML recommendation system",
    description:
      "A content-based movie recommendation system using similarity algorithms to generate personalized, relevant suggestions.",
    year: "2024",
    role: "ML Developer",
    tags: ["Python", "Scikit-learn", "Pandas"],
    code: "https://github.com/mtayyab9558/Movie-Recommendation-System",
    accent: "#FF4D6D",
    bg: "linear-gradient(135deg,#1a0710 0%,#3a0d1d 60%,#0d0408 100%)",
    word: "CINEMA",
  },
  {
    name: "Skin Virus Detection",
    short: "Deep learning classifier",
    description:
      "A skin disease classifier using transfer learning on VGG16, ResNet50 and DenseNet121 with image preprocessing for medical image analysis.",
    year: "2025",
    role: "ML Developer",
    tags: ["Python", "CNN", "VGG16", "ResNet50"],
    code: "https://github.com/mtayyab9558/Skin-Virus-Detection-Using-Pre-trained-AI-Models",
    accent: "#A78BFA",
    bg: "linear-gradient(135deg,#120c24 0%,#24184a 60%,#0a0714 100%)",
    word: "VISION AI",
  },
];

export type Service = {
  title: string;
  tags: string[];
  description: string;
  bg: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: "Full Stack Development",
    tags: ["Next.js", "Node.js", "TypeScript"],
    description:
      "End-to-end web applications — from database schema and REST APIs to polished, responsive interfaces — built to scale and easy to maintain.",
    bg: "linear-gradient(135deg,#0b2a17,#00DE51 180%)",
    icon: "{ }",
  },
  {
    title: "Frontend Engineering",
    tags: ["React.js", "Tailwind CSS", "Responsive"],
    description:
      "Fast, accessible, pixel-perfect UIs with reusable component systems, clean state management and strong Core Web Vitals.",
    bg: "linear-gradient(135deg,#101a33,#3b82f6 180%)",
    icon: "</>",
  },
  {
    title: "Backend & APIs",
    tags: ["Express.js", "MongoDB", "PostgreSQL"],
    description:
      "Secure RESTful APIs, authentication systems and SQL/NoSQL data layers that keep your product reliable under real traffic.",
    bg: "linear-gradient(135deg,#2a1a08,#f59e0b 180%)",
    icon: "API",
  },
  {
    title: "AI & Automation",
    tags: ["LLMs", "TensorFlow", "Scikit-learn"],
    description:
      "Integrating LLMs, AI APIs and ML models into products, plus automation workflows that remove repetitive work.",
    bg: "linear-gradient(135deg,#1c1033,#a78bfa 180%)",
    icon: "AI",
  },
  {
    title: "Cloud & DevOps",
    tags: ["AWS EC2", "Docker", "GitHub Actions"],
    description:
      "Containerized deployments, CI/CD pipelines and cloud infrastructure so shipping is repeatable and stress-free.",
    bg: "linear-gradient(135deg,#0b2428,#22d3ee 180%)",
    icon: "CI",
  },
];

export type Tech = { name: string; desc: string; level: number; badge: string; color: string };

export const techStack: Tech[] = [
  { name: "React.js & Next.js", desc: "Frontend frameworks", level: 92, badge: "Re", color: "#61DAFB" },
  { name: "TypeScript", desc: "Typed JavaScript", level: 88, badge: "TS", color: "#3178C6" },
  { name: "Node.js & Express", desc: "Backend runtime & APIs", level: 85, badge: "No", color: "#5FA04E" },
  { name: "Tailwind CSS", desc: "Utility-first styling", level: 94, badge: "Tw", color: "#38BDF8" },
  { name: "MongoDB & PostgreSQL", desc: "NoSQL & SQL databases", level: 82, badge: "DB", color: "#47A248" },
  { name: "Python & ML", desc: "TensorFlow, Scikit-learn", level: 78, badge: "Py", color: "#FFD43B" },
  { name: "AWS & Docker", desc: "Cloud & containers", level: 75, badge: "Ops", color: "#FF9900" },
];

export const highlightStats = [
  { value: 50, suffix: "K+", label: "Lines of code shipped" },
  { value: 3, suffix: "+", label: "Years in production" },
];

// Career highlights taken from the resume (shown in the slider).
export const highlights = [
  {
    text: "Contributed 50,000+ lines of code to an established enterprise codebase, building database-driven ERP modules and reporting systems.",
    title: "Technical Consultant",
    org: "Inbox Business Technologies",
  },
  {
    text: "Designing and shipping RESTful APIs with SQL and NoSQL integrations that power data-driven, enterprise-level workflows.",
    title: "Full Stack Developer",
    org: "Margalla Heavy Industries",
  },
  {
    text: "Built reusable React component systems and optimized performance across responsive, maintainable web applications.",
    title: "Frontend Developer",
    org: "Affability Production",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "service", label: "Services" },
  { id: "tech", label: "Tech Stack" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
] as const;
