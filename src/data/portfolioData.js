import { FaGithub, FaLinkedin, FaYoutube, FaInstagram } from "react-icons/fa";
import homeProfileImg from "@/assets/home-profile.jpg";

/**
 * Centralized profile and portfolio data for Mohit Sharma.
 * Grounded directly in Mohit_Resume.pdf and existing repository links.
 */
export const profileData = {
  brandName: "WebTech",
  siteName: "WebTechWorld",
  name: "Mohit Sharma",
  role: "Full Stack Developer",
  stackHeadline: "React.js · Next.js · Node.js",
  location: "Delhi, India",
  phone: "+91 96251 84227",
  email: "mohit.sharma327043@gmail.com",
  tagline:
    "Full Stack Developer building SaaS and web applications with React, Next.js, Node.js, PostgreSQL, and MongoDB.",
  shortBio:
    "I’m Mohit Sharma, a Full Stack Developer based in Delhi, India, experienced in building SaaS and web applications using React, Next.js, Node.js, PostgreSQL, and MongoDB. This is my personal space to share technical notes, project learnings, and development experiences.",
  aboutParagraphs: [
    "I’m a Full Stack Developer experienced in building SaaS and web applications using React, Next.js, Node.js, PostgreSQL, and MongoDB. I focus on developing REST APIs, real-time features, and responsive UIs that scale cleanly.",
    "Currently, I work as an Assistant Software Developer at Optimize Innovation in Delhi, where I design RESTful APIs with Node.js and Prisma, optimize search and data retrieval performance, uphold code quality through peer reviews and ESLint, and maintain peer-to-peer streaming connections using WebSocket and Janus.",
    "Previously, I interned at Optimize Innovation as an Assistant Software Developer Intern and at iDESIGN.market in Gurugram as a Frontend Developer Intern. I’m completing my Bachelor of Computer Applications (BCA) at Amity University, Delhi (2026).",
  ],
  interests: [
    "Scalable SaaS & full-stack web architecture",
    "RESTful API design & database query optimization",
    "Real-time systems with WebSockets, Socket.IO & Janus",
    "Clean, responsive UI engineering & technical writing",
  ],
  homeAvatar: homeProfileImg,
  avatar:
    "https://res.cloudinary.com/domcmvqa3/image/upload/v1727754484/grfjzgex2x5h1xhxfiib.jpg",
  githubUrl: "https://github.com/MohitProg/",
  linkedinUrl: "https://www.linkedin.com/in/mohit-sharma-3251722a9/",
  youtubeUrl: "https://www.youtube.com/@itssladd99",
  instagramUrl: "https://www.instagram.com/unemployed_mohit/",
};

export const socialLinks = [
  {
    name: "LinkedIn",
    handle: "mohit-sharma-3251722a9",
    url: "https://www.linkedin.com/in/mohit-sharma-3251722a9/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    handle: "@MohitProg",
    url: "https://github.com/MohitProg/",
    icon: FaGithub,
  },
  {
    name: "YouTube",
    handle: "@itssladd99",
    url: "https://www.youtube.com/@itssladd99",
    icon: FaYoutube,
  },
  {
    name: "Instagram",
    handle: "@unemployed_mohit",
    url: "https://www.instagram.com/unemployed_mohit/",
    icon: FaInstagram,
  },
];

export const skillCategories = [
  {
    category: "Frontend",
    description: "Responsive interfaces, modern React frameworks, and reusable UI libraries.",
    items: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "shadcn/ui",
      "Responsive UI Development",
    ],
  },
  {
    category: "Backend & Real-Time",
    description: "REST APIs, relational data access, streaming, and real-time messaging.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "Socket.IO",
      "Janus",
      "SMTP",
    ],
  },
  {
    category: "Databases & ORM",
    description: "Schema modeling, query optimization, and CRUD across SQL & NoSQL.",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Prisma"],
  },
  {
    category: "Languages",
    description: "Core programming languages used across web and verification features.",
    items: ["JavaScript", "TypeScript", "Java", "Python (face-verification)"],
  },
  {
    category: "Cloud, Storage & Tools",
    description: "Cloud media storage, code quality, deployment, and API testing.",
    items: ["AWS S3", "GitHub", "Postman", "ESLint", "Cloudinary", "Render"],
  },
  {
    category: "AI Tools & Models",
    description: "AI workflows and LLM integrations used in development and products.",
    items: ["Gemini", "Claude", "ChatGPT"],
  },
];

export const experienceList = [
  {
    company: "Optimize Innovation",
    location: "Delhi",
    role: "Assistant Software Developer",
    duration: "September 2025 – Present",
    summary:
      "Building backend APIs, optimizing high-traffic data retrieval, maintaining code quality, and supporting real-time streaming.",
    responsibilities: [
      "Designed and developed RESTful APIs using Node.js and Prisma ORM for efficient data access and robust CRUD operations across relational databases.",
      "Enhanced search and data retrieval performance by optimizing queries and integrating custom filtering mechanisms within a high-traffic operational insights platform.",
      "Maintained high code quality through peer code reviews and adherence to clean code principles using ESLint.",
      "Maintained peer-to-peer connections between users for streaming using WebSocket and Janus.",
    ],
  },
  {
    company: "Optimize Innovation",
    location: "Delhi",
    role: "Assistant Software Developer Intern",
    duration: "April 2025 – September 2025",
    summary:
      "Developed reusable UI components, shipped frontend features, and verified API/form validation behavior.",
    responsibilities: [
      "Built and refined reusable website UI components and implemented responsive layouts across frontend screens.",
      "Developed new frontend functionality, fixed UI-level bugs, and validated API responses and form/API validation behavior.",
    ],
  },
  {
    company: "iDESIGN.market",
    location: "Gurugram",
    role: "Frontend Developer Intern",
    duration: "April 2024 – July 2024",
    summary:
      "Worked on responsive React.js screens, REST API integrations, bug fixes, and authentication flows.",
    responsibilities: [
      "Developed responsive React.js interfaces and integrated frontend screens with REST APIs.",
      "Worked on UI improvements, frontend bug fixes, and secure authentication-related interface flows.",
    ],
  },
];

export const projectsList = [
  {
    id: "ai-resume-builder",
    title: "AI Resume Builder & Resume Tracker",
    description:
      "Built an application that lets users create and manage resumes, choose from multiple templates, generate resume PDFs, and download them. Includes CRUD operations, AI-assisted resume generation, and resume-history tracking.",
    technologies: ["React.js", "Tailwind CSS", "Prisma", "MongoDB", "Gemini AI"],
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=900&auto=format&fit=crop&q=80",
    githubUrl: "https://github.com/MohitProg/",
    liveUrl: "https://ai-resume-builder-omega-ochre.vercel.app/",
    status: "",
  },
  {
    id: "social-media-application",
    title: "Social Media Application",
    status: "Ongoing",
    description:
      "Developing a responsive social platform with posts, follow/unfollow, likes, saved posts, comments, and Google OAuth authentication. Features real-time notifications and active/inactive user status via Socket.IO, plus AWS S3 for profile photos and media uploads.",
    technologies: [
      "React.js",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Socket.IO",
      "AWS S3",
      "Google OAuth",
      "shadcn/ui",
    ],
    image:
      "https://plus.unsplash.com/premium_photo-1683977922495-3ab3ce7ba4e6?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    githubUrl: "https://github.com/MohitProg/",
    liveUrl: "https://ai-social-media-web-app-5l49.vercel.app/",
  },
  // {
  //   id: "webtech-blog-webapp",
  //   title: "WebTech Blog WebApp",
  //   description:
  //     "Built a MERN-based blogging application with post creation, editing, deletion, likes, comments, and saved blogs, complete with a responsive editorial interface and OTP-verified login and registration flows.",
  //   technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
  //   image:
  //     "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=900&auto=format&fit=crop&q=80",
  //   githubUrl: "https://github.com/MohitProg/personal-web-frontend",
  //   liveUrl: "https://webtechversion2.web.app",
  //   status: "",
  // },
];

export const educationList = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University, Delhi",
    duration: "2026",
    type: "Education",
    details: "",
  },
  {
    degree: "Web Development Certification",
    institution: "Global Institute of Cyber Security and Ethical Hacking",
    duration: "6-month program",
    type: "Certification",
    details: "",
  },
  {
    degree: "Data Structures & Algorithms",
    institution: "Apna College",
    duration: "In progress",
    type: "Coursework",
    details: "Ongoing coursework (not listed as a completed certification).",
  },
];

export const journeyHighlights = [
  {
    step: "2024",
    title: "Frontend Intern at iDESIGN.market",
    description:
      "Built responsive React.js interfaces, integrated REST APIs, resolved frontend bugs, and worked on authentication UI flows in Gurugram.",
  },
  {
    step: "2025",
    title: "Intern to Assistant Software Developer",
    description:
      "Joined Optimize Innovation in Delhi—moving from reusable UI components and validation into full-stack Node.js, Prisma, query optimization, and WebSocket/Janus streaming.",
  },
  {
    step: "2026",
    title: "BCA & Full-Stack SaaS Projects",
    description:
      "Completing my BCA at Amity University while building an AI Resume Builder, a real-time Social Media platform, and writing on WebTechWorld.",
  },
];

export const blogTopics = [
  { label: "Programming", value: "programming", description: "Concepts, patterns, and problem solving." },
  { label: "Tech", value: "tech", description: "Web technologies, tools, and workflows." },
  { label: "News", value: "news", description: "Updates and shifts across the developer ecosystem." },
  { label: "Mobile", value: "mobile", description: "Mobile devices, apps, and trends." },
  { label: "Computer", value: "computer", description: "Systems, fundamentals, and hardware notes." },
];
