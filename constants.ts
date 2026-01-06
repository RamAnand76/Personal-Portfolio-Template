import { Profile, Project, Experience, Social } from './types';

export const PROFILE: Profile = {
  name: "JITHU FRANCIS",
  title: "Python Developer",
  tagline: "Architecting scalable backends with clean code and modern tech.",
  bio: "I am a passionate Python Developer with expertise in building robust, scalable web applications. My focus lies in backend architecture, API development, and cloud-native solutions using Django, FastAPI, and AWS.",
  location: "Kerala, India",
  email: "hello@jithufrancis.dev"
};

export const SOCIALS: Social[] = [
  { platform: "GitHub", url: "https://github.com", icon: "Github" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
  { platform: "Dribbble", url: "https://dribbble.com", icon: "Dribbble" },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-COMMERCE API",
    category: "Backend Architecture",
    description: "A high-performance RESTful API for a multi-vendor marketplace handling 10k+ concurrent requests.",
    image: "https://picsum.photos/800/600?random=10",
    tech: ["Python", "Django", "PostgreSQL", "Redis"],
    link: "#"
  },
  {
    id: 2,
    title: "CLOUD DATA PIPELINE",
    category: "Cloud Engineering",
    description: "Automated ETL pipeline using Docker containers and AWS Lambda for real-time data processing.",
    image: "https://picsum.photos/800/600?random=11",
    tech: ["AWS", "Docker", "FastAPI", "Pandas"],
    link: "#"
  },
  {
    id: 3,
    title: "TASKMASTER SAAS",
    category: "Web Application",
    description: "Project management tool with real-time updates using WebSockets.",
    image: "https://picsum.photos/800/600?random=12",
    tech: ["FastAPI", "React", "WebSockets", "Docker"],
    link: "#"
  },
  {
    id: 4,
    title: "HEALTH AI ANALYTICS",
    category: "AI Integration",
    description: "Backend system for analyzing medical data with integrated machine learning models.",
    image: "https://picsum.photos/800/600?random=13",
    tech: ["Python", "TensorFlow", "Django", "Celery"],
    link: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Senior Python Developer",
    company: "TechSolutions",
    period: "2022 - Present",
    description: "Architecting microservices using FastAPI and managing AWS infrastructure for scalability."
  },
  {
    id: 2,
    role: "Backend Developer",
    company: "WebCorp",
    period: "2020 - 2022",
    description: "Developed and maintained Django-based web applications, optimized database queries, and implemented CI/CD pipelines."
  },
  {
    id: 3,
    role: "Python Intern",
    company: "StartUp Inc",
    period: "2019 - 2020",
    description: "Assisted in developing REST APIs and writing automation scripts using Python."
  }
];
