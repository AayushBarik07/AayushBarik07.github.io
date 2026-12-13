import ewbLogo from '../assets/Insternships/EWB.png';
import zaalimaLogo from '../assets/Insternships/Zaalima.png';
import yugaYatraLogo from '../assets/Insternships/YugaYatra.png';
import bluestockLogo from '../assets/Insternships/Bluestock.png';
import techwizLogo from '../assets/Insternships/download.jpg';

export const experienceData = [
  {
    id: "01",
    year: "2026",
    logo: ewbLogo,
    logoBg: "bg-black",
    organization: "EWB EDUTECH",
    role: "AWS INTERN",
    company: "EWB Edutech Private Limited",
    date: "OCT 2026 — OCT 2026",
    side: "right",
    bullets: [
      "Designed a two-VPC AWS network architecture with public/private subnets, CIDR ranges, Internet Gateway, and route tables.",
      "Configured VPC Peering, EC2 bastion-host access, and security groups for controlled network security.",
      "Organized and validated cloud infrastructure configurations using Terraform."
    ],
    technologies: [
      "AWS",
      "VPC",
      "EC2",
      "TERRAFORM",
      "NETWORKING"
    ]
  },
  {
    id: "02",
    year: "2026",
    logo: zaalimaLogo,
    logoBg: "bg-white",
    organization: "ZAALIMA",
    role: "WEB DEVELOPER",
    company: "Zaalima Development Pvt. Ltd.",
    date: "JUL 2026 — SEP 2026",
    location: "CHENNAI, TAMIL NADU",
    side: "left",
    highlight: "2 FULL-STACK APPS",
    bullets: [
      "Built an AI-powered Applicant Tracking System with Google Gemini resume analysis, Kanban pipeline, and email notifications.",
      "Developed a Multi-Tenant E-Commerce SaaS Platform supporting Customer, Vendor, and Super Admin roles across 7 categories and 105 subcategories.",
      "Engineered RBAC REST APIs, Stripe payment webhooks, revenue analytics, Excel reporting, and 5+ third-party integrations."
    ],
    technologies: [
      "REACT.JS",
      "NODE.JS",
      "EXPRESS.JS",
      "POSTGRESQL",
      "MONGODB",
      "STRIPE",
      "GEMINI AI"
    ]
  },
  {
    id: "03",
    year: "2026",
    logo: yugaYatraLogo,
    logoBg: "bg-white",
    organization: "YUGAYATRA",
    role: "SOFTWARE DEVELOPER INTERN",
    company: "YugaYatra Retail (OPC) Pvt. Ltd. · Freshin10.com",
    date: "JAN 2026 — MAR 2026",
    location: "CHENNAI, TAMIL NADU",
    side: "right",
    bullets: [
      "Admin panel and CRM features shipped with PostgreSQL/Supabase.",
      "Owned debugging, testing and monitoring.",
      "Agile planning, code reviews and REST API documentation."
    ],
    technologies: [
      "REACT.JS",
      "POSTGRESQL",
      "SUPABASE",
      "NODE.JS",
      "CSS"
    ]
  },
  {
    id: "04",
    year: "2025",
    logo: bluestockLogo,
    logoBg: "bg-white",
    organization: "BLUESTOCK",
    role: "SDE INTERN",
    company: "BLUESTOCK",
    date: "FEB 2025 — MAR 2025",
    location: "CHENNAI, TAMIL NADU",
    side: "left",
    highlight: "30+ PAGES OWNED",
    bullets: [
      "Frontend development owned end-to-end.",
      "Node.js REST APIs backed by PostgreSQL.",
      "Real-time IPO data delivered to the frontend."
    ],
    technologies: [
      "HTML",
      "CSS",
      "JAVASCRIPT",
      "BOOTSTRAP",
      "POSTGRESQL"
    ]
  },
  {
    id: "05",
    year: "2023–25",
    logo: techwizLogo,
    logoBg: "bg-white",
    organization: "TECHWIZ",
    category: "LEADERSHIP",
    role: "PRESIDENT — TECHWIZ",
    company: "Technical Club, SRM Institute of Science and Technology",
    date: "AUG 2023 — MAR 2025",
    side: "right",
    bullets: [
      "Led a 30-member team running 10+ technical events and hackathons, growing student participation."
    ],
    metrics: [
      "30 TEAM MEMBERS",
      "10+ EVENTS & HACKATHONS"
    ]
  }
];
