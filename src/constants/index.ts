import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  docker,
  threejs,
  smartmeet,
  healthwise,
  frozenfresh,
  blissorganic,
  jwellbeans,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full Stack Development",
    icon: web,
  },
  {
    title: "Java & Spring Boot",
    icon: backend,
  },
  {
    title: "MERN Stack Development",
    icon: mobile,
  },
  {
    title: "AI Solutions",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "Java",
    icon: typescript,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Python",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "Spring Boot",
    icon: backend,
  },
  {
    name: "Express.js",
    icon: nodejs,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "Full Stack Developer Intern",
    companyName: "Riyoshi Global Pvt. Ltd.",
    icon: web,
    iconBg: "#383E56",
    date: "July 2025 - Present",
    points: [
      "Developed responsive and dynamic user interfaces using React.js for real-world web applications.",
      "Built secure and scalable backend REST APIs using Node.js and Express.js.",
      "Integrated MongoDB databases for efficient data storage and retrieval.",
      "Implemented Admin Dashboards with role-based authentication and authorization.",
      "Collaborated with the team using Git and GitHub, following best practices in the software development lifecycle.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "Clean and maintainable code with a problem-solving mindset. Always delivers high-quality, scalable solutions.",
    name: "Clean Code",
    designation: "Strength",
    company: "Development",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
  },
  {
    testimonial:
      "Fast learner with strong backend development skills. Quickly adapts to new technologies and frameworks.",
    name: "Fast Learner",
    designation: "Strength",
    company: "Growth",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Expertise in AI integration and modern UI design. Brings innovative solutions with excellent team collaboration.",
    name: "AI & Innovation",
    designation: "Strength",
    company: "Technology",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "SmartMeet",
    description:
      "An AI-powered SaaS meeting platform that automates scheduling, transcription, AI-generated meeting summaries, sentiment analysis, and engagement tracking for remote teams.",
    tags: [
      {
        name: "java",
        color: "blue-text-gradient",
      },
      {
        name: "springboot",
        color: "green-text-gradient",
      },
      {
        name: "react",
        color: "pink-text-gradient",
      },
    ],
    image: smartmeet,
    sourceCodeLink: "https://github.com/Durgeshkose",
  },
  {
    name: "HealthWise AI",
    description:
      "An AI-powered healthcare platform that analyzes medical reports using OCR and NLP, provides personalized health insights, diet recommendations, and a RAG-powered AI chatbot.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "flask",
        color: "green-text-gradient",
      },
      {
        name: "ai-ml",
        color: "pink-text-gradient",
      },
    ],
    image: healthwise,
    sourceCodeLink: "https://github.com/Durgeshkose",
  },
  {
    name: "FrozenFresh",
    description:
      "A modern MERN Stack e-commerce application for frozen food ordering featuring authentication, shopping cart, admin dashboard, and responsive UI.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: frozenfresh,
    sourceCodeLink: "https://github.com/Durgeshkose",
  },
  {
    name: "Bliss Organic Store",
    description:
      "A full-featured online organic shopping platform with product management, secure authentication, order processing, and responsive design.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: blissorganic,
    sourceCodeLink: "https://github.com/Durgeshkose",
  },
  {
    name: "JwellBeans",
    description:
      "A jewelry e-commerce platform with modern UI, product management, secure login system, and REST API integration.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: jwellbeans,
    sourceCodeLink: "https://github.com/Durgeshkose",
  },
];

export { services, technologies, experiences, testimonials, projects };
