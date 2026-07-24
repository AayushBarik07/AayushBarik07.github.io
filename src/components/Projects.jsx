import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Play, ArrowDown } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FaGithub } from 'react-icons/fa6'

import FeedFlowPic from '../assets/CoverImage/FeedFlow-pic.png'
import HealthcasePic from '../assets/CoverImage/Healthcase-ocr pic.png'
import ExpenseTracker from '../assets/CoverImage/Expense-Tracker.png'
import ChatbotPic from '../assets/CoverImage/chatbot-pic.png'
import ConvoAIPic from '../assets/CoverImage/convoAI-pic.png'
import SkillCompassPic from '../assets/CoverImage/skill-compass-pic.png'

const projectImages = [
  FeedFlowPic,
  HealthcasePic,
  ExpenseTracker,
  ChatbotPic,
  ConvoAIPic,
  SkillCompassPic
];

const formatDate = (value) => {
  if (!value) return 'Recently updated'
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return 'Recently updated'
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const toShowcaseProject = (repo, index) => ({
  title: repo.name,
  category: repo.primaryLanguage?.name || 'Pinned Repo',
  date: formatDate(repo.updatedAt),
  description: repo.description || 'Pinned GitHub repository from the portfolio showcase.',
  url: repo.url,
  homepageUrl: repo.homepageUrl || null,
  techStack: repo.repositoryTopics?.nodes?.map(node => node.topic.name) || [],
  readmeContent: repo.object?.text || '',
  image: projectImages[index % projectImages.length],
  language: repo.primaryLanguage?.name || 'Code',
  variant: index % 2 === 0 ? 'editorial' : 'workspace',
})

const ProjectArtwork = ({ variant }) => {
  return (
    <div className="relative h-full overflow-hidden bg-[transparent]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(244,241,235,0.1),transparent_50%)]" />
      <div className="absolute left-[20%] top-[20%] h-[60%] w-[60%] rounded-xl bg-black border border-white/5 shadow-[0_0_30px_rgba(244,241,235,0.05)]" />
      <div className="absolute left-[30%] top-[30%] h-[40%] w-[40%] rounded-md bg-[#F4F1EB]/10 border border-[#F4F1EB]/20" />
    </div>
  )
}

const ProjectVisual = ({ project }) => {
  if (project.image) {
    return (
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
      />
    )
  }
  return <ProjectArtwork variant={project.variant} />
}

const ProjectMarquee = ({ projects, onReveal }) => {
  const [hovered, setHovered] = useState(false)
  const tiles = [...projects, ...projects, ...projects, ...projects]

  return (
    <div
      className="relative w-full overflow-hidden cursor-pointer"
      style={{ height: '22rem' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onReveal}
    >
      <div
        className="flex h-full gap-4"
        style={{
          width: 'max-content',
          animation: hovered ? 'marquee 30s linear infinite paused' : 'marquee 30s linear infinite',
        }}
      >
        {tiles.map((project, i) => (
          <div key={`${project.title}-${i}`} className="h-full shrink-0 rounded-[1.5rem] overflow-hidden group border border-white/5" style={{ width: '28rem' }}>
            <ProjectVisual project={project} />
          </div>
        ))}
      </div>

      <div
        className="absolute inset-0 transition-all duration-400 pointer-events-none"
        style={{
          backdropFilter: hovered ? 'blur(6px)' : 'blur(0px)',
          background: hovered ? 'rgba(9,11,10,0.6)' : 'rgba(9,11,10,0)',
          transition: 'backdrop-filter 0.35s ease, background 0.35s ease',
        }}
      />

      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'scale(1)' : 'scale(0.7)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#F4F1EB] text-white shadow-[0_0_40px_rgba(244,241,235,0.5)] pointer-events-auto">
            <ArrowUpRight className="h-9 w-9" />
          </div>
          <span className="text-white font-bold text-lg tracking-[0.2em] uppercase drop-shadow-lg select-none">
            View Projects
          </span>
        </div>
      </div>

      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
      `}</style>
    </div>
  )
}

const ProjectCard = ({ project, onViewProject }) => (
  <article className="relative group overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm shadow-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(244,241,235,0.15)] hover:border-[#F4F1EB]/30 flex flex-col h-full rounded-[2rem]">
    <div className="relative shrink-0 overflow-hidden rounded-t-[2rem]" style={{ height: '22rem' }}>
      <ProjectVisual project={project} />
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title}`}
        className="absolute right-5 top-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white border border-white/10 hover:bg-[#F4F1EB] hover:border-[#F4F1EB] shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all duration-300 ease-out group-hover:scale-110 z-10"
      >
        <ArrowUpRight className="h-6 w-6" />
      </a>
    </div>
    <div className="px-6 pt-5 pb-16 sm:px-7 sm:pb-20 flex flex-col flex-1">
      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center border border-[#F4F1EB]/30 bg-[#F4F1EB]/10 px-4 py-1.5 text-[10px] font-mono tracking-widest uppercase text-[#F4F1EB]">
          {project.category}
        </span>
        <span className="text-xs font-mono text-slate-500">{project.date}</span>
      </div>
      <h3 className="mt-5 text-[clamp(1.8rem,3vw,2.5rem)] font-black uppercase tracking-tight leading-[1] text-white">
        {project.title}
      </h3>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 flex-1">
        {project.description}
      </p>
      <div className="my-6 h-px w-full bg-gradient-to-r from-[#F4F1EB]/0 via-[#F4F1EB]/20 to-[#F4F1EB]/0" />
    </div>
    <button
      type="button"
      onClick={() => onViewProject(project)}
      className="absolute right-6 bottom-6 inline-flex items-center gap-2 bg-black px-5 py-2.5 text-xs font-mono uppercase tracking-widest text-white cursor-pointer transition-all duration-300 border border-white/10 hover:bg-[#F4F1EB] hover:border-[#F4F1EB] hover:shadow-[0_0_20px_rgba(244,241,235,0.4)]"
    >
      View Details
      <ArrowUpRight className="h-4 w-4" />
    </button>
  </article>
)

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  const contentToRender = project.readmeContent || 'No detailed README available.';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[2rem] border border-[#F4F1EB]/20 bg-[#0A39F5] shadow-[0_0_100px_rgba(244,241,235,0.15)] overflow-hidden">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/5 backdrop-blur-md hover:bg-[#F4F1EB] transition-colors cursor-pointer text-white shadow-sm border border-white/10 hover:border-[#F4F1EB]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-12 custom-scrollbar">
          <div className="flex flex-col items-start mb-8 gap-4 pr-12">
            <div className="flex flex-wrap items-center gap-4 mb-2">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono uppercase text-[#D6B05E]">
                {project.language}
              </span>
              <span className="text-sm font-mono text-slate-500">Updated {project.date}</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-[1.1]">
              {project.title}
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mt-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10 pb-10 border-b border-white/10">
            {project.techStack.map(tech => (
              <span key={tech} className="rounded-full border border-white/5 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>

          <div className="prose prose-invert prose-slate max-w-none prose-headings:text-white prose-a:text-[#F4F1EB]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{contentToRender}</ReactMarkdown>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-4">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-white px-6 py-3 text-sm font-bold text-black transition-all hover:bg-gray-200"
            >
              <FaGithub className="h-5 w-5" /> View on GitHub
            </a>
            {project.homepageUrl && (
              <a
                href={project.homepageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F4F1EB]/50 bg-[#F4F1EB]/10 px-6 py-3 text-sm font-bold text-[#F4F1EB] transition-all hover:bg-[#F4F1EB] hover:text-white"
              >
                <ArrowUpRight className="h-5 w-5" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const fallbackProjects = [
  {
    title: "HealthOCR-Scan",
    category: "Jupyter Notebook",
    date: "Jun 26, 2026",
    description: "This project focuses on extracting structured medical data from unstructured PDF files using OCR and custom parsing techniques.",
    url: "https://github.com/AayushBarik07/HealthOCR-Scan",
    homepageUrl: null,
    techStack: ["Python", "FastAPI", "OpenCV", "Tesseract", "Google Gemini"],
    readmeContent: `# OCR based Medical Data Extraction Project

## Introduction
Health insurance companies are heavily regulated and must follow strict procedures to process claims. This involves processing thousands of patient details and medical prescriptions sent by hospitals and extracting useful structured data from them. Often, this is outsourced to data analytics companies who process these scanned images manually—a slow, error-prone, and unscalable approach, especially during high-demand periods. 

This project solves this problem by building an automated, end-to-end medical data extraction pipeline. It takes scanned PDF documents (prescriptions or patient details), automatically applies Optical Character Recognition (OCR) to read the text, and leverages a Large Language Model (LLM) to structure the messy output into clean, usable JSON data.

## Tech Stack
* **Frontend:** HTML, CSS, JavaScript (Vite)
* **Backend:** Python, FastAPI
* **Computer Vision:** OpenCV, pdf2image (Poppler)
* **OCR Engines:** Tesseract OCR, EasyOCR
* **AI/LLM:** Google Gemini AI (gemini-1.5-flash)
* **Testing:** Pytest

## Features
* **Modern Web Interface:** A sleek, user-friendly frontend allowing users to upload documents and instantly view the extracted fields.
* **Intelligent Dual-OCR Routing:** The backend employs a "Smart Fallback" algorithm. It instantly routes documents to **Tesseract OCR** for blazing-fast extraction (1-2 seconds). If it detects the document is handwritten (by analyzing alphanumeric density), it seamlessly falls back to the heavy-duty **EasyOCR** engine to guarantee high accuracy.
* **Resilient AI Parsing:** Unlike rigid Regular Expression (Regex) parsers that break when a document layout changes, this project routes the raw OCR text through **Google Gemini AI**. The AI intelligently acts as a human reader, accurately pulling out data regardless of the document's structure, font, or layout.
* **Automated Image Preprocessing:** Automatically converts PDFs to images and applies adaptive thresholding via OpenCV to clean up dark shadows, noise, and artifacts before OCR extraction.

## Architecture Diagram
\`\`\`mermaid
graph TD
    A[User] -->|Uploads PDF| B(Frontend Web App)
    B -->|Sends Document| C{FastAPI Backend}
    C -->|pdf2image & OpenCV| D[Preprocessed Image]
    
    D -->|Speed-First Attempt| E(Tesseract OCR)
    E --> F{Is Text Gibberish?}
    
    F -->|Yes: Handwritten| G(EasyOCR)
    F -->|No: Typed| H[Raw Extracted Text]
    G --> H
    
    H -->|Prompt Injection| I((Google Gemini AI))
    I -->|Structured JSON| C
    C -->|Displays Data| B
\`\`\`

## Configuration & Setup

### 1. Prerequisites
Ensure you have the following system-level dependencies installed:
* **Python 3.10+**
* **Node.js & npm** (for the frontend)
* **Poppler** (for PDF to Image conversion)
* **Tesseract OCR** (Local installation)

### 2. Backend Setup
1. Open a terminal in the project root.
2. Install the required python packages:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`
3. Create a \`.env\` file in the root directory and add your Google Gemini API Key:
   \`\`\`env
   GEMINI_API_KEY="your_api_key_here"
   \`\`\`
4. Start the FastAPI server:
   \`\`\`bash
   python backend/src/main.py
   \`\`\`

### 3. Frontend Setup
The frontend is built with vanilla JavaScript but bundled using Vite.
1. Open a second terminal and navigate to the frontend folder:
   \`\`\`bash
   cd frontend-web
   \`\`\`
2. Install the node modules:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Open the provided localhost URL in your browser to use the application!

## Conclusion
By combining lightning-fast traditional OCR engines with modern AI Large Language Models, this software can save data entry workers up to 60 seconds per document. Cumulatively, this saves a tremendous amount of time, allowing companies to process claims significantly faster, handle peak season volumes without hiring temporary workers, and drastically reduce human error.
`,
    image: HealthcasePic,
    language: "Jupyter Notebook",
    variant: "editorial"
  },
  {
    title: "Feed-Flow",
    category: "TypeScript",
    date: "Jun 22, 2026",
    description: "FeedFlow is a React Native mobile application built to give you back control over your digital consumption.",
    url: "https://github.com/AayushBarik07/Feed-FLow",
    homepageUrl: "https://expo.dev/accounts/aayu_07/projects/FeedFlow/builds/ab361872-f1e5-47a1-816a-5c9f1daa0d6f",
    techStack: ["React Native", "Supabase", "Gemini AI", "N8N"],
    readmeContent: "A personal firewall and curation engine for your Instagram feed.",
    image: FeedFlowPic,
    language: "TypeScript",
    variant: "workspace"
  },
  {
    title: "SkillCompass",
    category: "JavaScript",
    date: "Jun 22, 2026",
    description: "SkillCompass is an AI-powered job-readiness platform designed to help you navigate your next career move with clarity.",
    url: "https://github.com/AayushBarik07/SkillCompass",
    homepageUrl: "https://skill-compass-psi.vercel.app",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB", "Gemini AI"],
    readmeContent: `# SkillCompass

> **Direction for your career growth.**

SkillCompass is an AI-powered job-readiness platform designed to help you navigate your next career move with clarity. It securely analyzes your resume against a target job description, identifies critical skill gaps, predicts potential interview questions, and generates a personalized, step-by-step 7-day action plan to get you interview-ready.

---

## Live Demo
[View Live Demo](https://skill-compass-psi.vercel.app/)

---

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 18, Tailwind CSS, Lucide Icons
- **Backend:** Next.js Serverless API Routes
- **Database:** MongoDB (Mongoose)
- **AI Engine:** Google Gemini AI (Gemini 1.5 Flash API)
- **Authentication:** Custom secure JWT-based authentication
- **Deployment:** Vercel

---

## Way of Approach & Architecture

SkillCompass is designed with a modern, serverless architecture focusing on speed and privacy:
1. **Secure Access:** Users authenticate via a custom JWT system to access their dashboard.
2. **Data Input:** Users upload their resume (PDF format) and paste the target Job Description (JD).
3. **Automated Parsing:** The platform securely extracts text from the PDF without storing the raw file permanently.
4. **AI Processing:** The resume text and JD are passed securely to the Gemini AI engine with a highly structured prompt to enforce a strict JSON schema output.
5. **Actionable Insights:** The backend parses the AI's JSON response and delivers real-time, interactive feedback to the user's dashboard.

### Application Flow Diagram

\`\`\`mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant NextJS_API
    participant MongoDB
    participant Gemini_AI

    User->>Frontend: Login / Authenticate
    Frontend->>NextJS_API: Validate Credentials
    NextJS_API->>MongoDB: Verify User
    NextJS_API-->>Frontend: JWT Token

    User->>Frontend: Upload Resume & Job Description
    Frontend->>NextJS_API: POST /api/analyze
    NextJS_API->>NextJS_API: Extract Text from Resume PDF
    NextJS_API->>Gemini_AI: Send prompt (Resume text + JD)
    Gemini_AI-->>NextJS_API: Return structured JSON analysis
    NextJS_API->>MongoDB: Save analysis results to User Profile
    NextJS_API-->>Frontend: Return Analysis Data
    Frontend-->>User: Render Match %, Skill Gaps & 7-Day Plan
\`\`\`

---

## Connection & Configuration

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/your-username/skillcompass.git
cd skillcompass
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Variables setup
Create a \`.env.local\` file in the root directory of the project and add the following keys:

\`\`\`env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/skillcompass?retryWrites=true&w=majority

# Secret key for JWT Authentication (can be any secure random string)
JWT_SECRET=your_super_secret_jwt_key_here

# Google Gemini API Key (Get it from Google AI Studio)
GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

### 4. Run the development server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## Contributing
Contributions are always welcome! Feel free to open issues or submit pull requests.

`,
    image: SkillCompassPic,
    language: "JavaScript",
    variant: "editorial"
  },
  {
    title: "Expense-Tracker",
    category: "JavaScript",
    date: "Jun 29, 2026",
    description: "Premium Expense Tracker is a state-of-the-art, modern financial management dashboard.",
    url: "https://github.com/AayushBarik07/Expense-Tracker",
    homepageUrl: "https://expense-tracker-sigma-two-95.vercel.app/login",
    techStack: ["React", "Vite", "Tailwind", "Node.js", "MongoDB"],
    readmeContent: `# 💎 Premium Expense Tracker

## 🌟 Introduction
Premium Expense Tracker is a state-of-the-art, modern financial management dashboard designed to help users effortlessly track their income and expenses. It features a stunning split-screen aesthetic, fully dynamic dark and light modes, and beautiful data visualizations. Built with an uncompromising focus on user experience and visual excellence, the application makes personal finance engaging and intuitive.

## 🚀 Live Demo
[**View the Live website Here**](https://expense-tracker-sigma-two-95.vercel.app/login) 

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI component library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS v4** - Utility-first styling with dynamic CSS variables
- **Recharts** - Beautiful, responsive data visualization (Pie charts, Bar charts, Line graphs)
- **React Router Dom** - Client-side routing
- **Context API** - Global state management for authentication and theme toggling

### Backend
- **Node.js & Express 5** - Fast, unopinionated web framework
- **MongoDB & Mongoose 9** - Flexible NoSQL database and object modeling
- **JSON Web Tokens (JWT)** - Secure authentication mechanism
- **BcryptJS** - Password hashing
- **Multer** - File uploading for profile avatars

## 🏛️ Architecture Diagram
Below is the high-level architecture of the application:

\`\`\`mermaid
graph TD
    subgraph Frontend [React Application - Vite]
        UI[User Interface]
        Ctx[Context API State]
        Router[React Router]
        Charts[Recharts Visualizations]
        
        UI <--> Ctx
        UI <--> Router
        UI --> Charts
    end

    subgraph Backend [Node.js Express Server]
        API[RESTful API Routes]
        Auth[JWT Middleware]
        Controllers[Business Logic]
        Models[Mongoose Models]
        
        API --> Auth
        Auth --> Controllers
        Controllers --> Models
    end

    subgraph Database [MongoDB]
        Users[(Users Collection)]
        Transactions[(Transactions Collection)]
    end

    Frontend -- HTTP/JSON (Axios) --> API
    Models <--> Database
\`\`\`

## ⚙️ Configuration & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd expense-tracker
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
\`\`\`
Create a \`.env\` file in the \`backend\` directory:
\`\`\`env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
\`\`\`
Start the backend server:
\`\`\`bash
npm run dev
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd frontend
npm install
\`\`\`
Create a \`.env\` file in the \`frontend\` directory:
\`\`\`env
VITE_API_URL=http://localhost:5000/api/v1
\`\`\`
Start the frontend development server:
\`\`\`bash
npm run dev
\`\`\`

## 🚀 Innovation and New Features

- **Premium Split-Screen Auth:** A highly tailored, visually distinct split-screen design on authentication pages matching top-tier fintech apps, featuring a permanent deep-dark premium gradient on the branding section.
- **Dynamic CSS Variable Theming:** Fully decoupled theming engine using native CSS variables integrated directly with Tailwind CSS. It allows for instant, seamless transitions between Light and Dark modes without component re-renders.
- **Glassmorphism Components:** Beautiful translucent cards and modals with soft shadows that give depth and hierarchy to financial data.
- **Unified Analytics Engine:** Interactive and responsive Recharts components that dynamically update colors based on the active theme (e.g., Electric Blue and Violet).
- **Secure File Uploads:** Integrated Multer pipeline for processing and serving customized user avatar images.
`,
    image: ExpenseTracker,
    language: "JavaScript",
    variant: "workspace"
  },
  {
    title: "ChatPDF-AI-Assistant",
    category: "Python",
    date: "Jun 02, 2026",
    description: "A production-ready FastAPI backend for an AI-powered PDF chatbot that combines LLM capabilities with document understanding through RAG.",
    url: "https://github.com/AayushBarik07/ChatPDF-AI-Assistant",
    homepageUrl: null,
    techStack: ["FastAPI", "MongoDB", "LangChain", "Claude API"],
    readmeContent: `# 🤖 AI PDF Chatbot - FastAPI Backend

> A production-ready FastAPI backend for an AI-powered PDF chatbot that combines LLM capabilities with document understanding through RAG (Retrieval Augmented Generation).

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Status](#project-status)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Progress Report](#progress-report)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## 📖 Overview

The **AI PDF Chatbot** is a sophisticated backend service that enables intelligent conversations about PDF documents. Users can upload PDF files, and the system extracts content, processes it through a RAG pipeline, and answers questions using Claude AI with full document context.

### Key Capabilities:
- 📄 **PDF Processing**: Automatic extraction and parsing of PDF documents
- 🧠 **RAG System**: Retrieval-Augmented Generation for context-aware responses
- 💬 **Conversational AI**: Natural language understanding with Claude API
- 💾 **Persistent Storage**: MongoDB for conversation history and documents
- ⚡ **High Performance**: Async/await architecture for concurrent requests
- 🔒 **Enterprise Ready**: Clean architecture, logging, error handling

---

## 🛠️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Framework** | FastAPI | 0.104.1 |
| **Server** | Uvicorn | 0.24.0 |
| **Language** | Python | 3.9+ |
| **Database** | MongoDB | 5.0+ |
| **Database Driver** | Motor (Async) | 3.3.2 |
| **LLM** | Anthropic Claude | API v0.7.1 |
| **RAG Framework** | LangChain | 0.1.7 |
| **PDF Processing** | HealthOCR-Scan | External Service |
| **Configuration** | Pydantic Settings | 2.1.0 |
| **Logging** | JSON Logger | 2.0.7 |
| **CORS** | FastAPI CORS | Built-in |
| **HTTP Client** | HTTPX (Async) | 0.25.2 |

---

## 📊 Project Status

| Component | Status | Details |
|-----------|--------|---------|
| **Backend Structure** | ✅ Complete | Modular FastAPI architecture |
| **API Endpoints** | ✅ Complete | Health, Chat, Document management |
| **MongoDB Integration** | ✅ Complete | Async driver (Motor) configured |
| **RAG Pipeline** | ✅ Complete | LangChain + Claude setup |
| **Error Handling** | ✅ Complete | Custom exceptions & logging |
| **Configuration** | ✅ Complete | Environment-based settings |
| **Documentation** | ✅ Complete | Swagger UI & ReDoc available |
| **Frontend** | ⏳ Pending | React/Vue to be implemented |
| **Testing** | ⏳ Pending | Unit & integration tests needed |
| **Deployment** | ⏳ Pending | Docker & cloud deployment |

---

## ✨ Features

- **FastAPI**: Modern, fast web framework for building APIs
- **Async/Await**: Full async support for high concurrency
- **RAG Pipeline**: LangChain-based retrieval augmented generation with Claude API
- **PDF Processing**: Integration with HealthOCR-Scan service for document extraction
- **MongoDB**: Persistent storage for conversations and documents
- **CORS**: Pre-configured for frontend integration
- **Structured Logging**: JSON logging to console and file for production monitoring
- **Clean Architecture**: Modular, scalable project structure with separation of concerns
- **Environment Management**: Pydantic Settings with dotenv for secure configuration
- **Error Handling**: Custom exception classes with proper HTTP status codes
- **Dependency Injection**: FastAPI dependencies for loose coupling
- **File Upload**: Secure PDF upload with size validation

## Project Structure

\`\`\`
app/
├── main.py                    # FastAPI entry point
├── config.py                  # Configuration & settings
├── api/
│   ├── routes/
│   │   ├── health.py          # Health check endpoints
│   │   ├── chat.py            # Chat/conversation endpoints
│   │   └── documents.py       # Document management endpoints
│   └── dependencies.py        # Dependency injection
├── services/
│   ├── chat_service.py        # Chat orchestration
│   ├── pdf_service.py         # PDF extraction integration
│   └── rag_service.py         # RAG pipeline
├── rag/
│   ├── retriever.py           # Vector retrieval
│   ├── embeddings.py          # Embedding setup
│   └── chains.py              # LangChain QA chains
├── models/
│   ├── request_models.py      # Request schemas
│   ├── response_models.py     # Response schemas
│   └── db_models.py           # Database models
├── utils/
│   ├── logger.py              # Logging configuration
│   ├── constants.py           # Constants
│   ├── exceptions.py          # Custom exceptions
│   └── logger.py              # Logging setup
└── uploads/                   # Uploaded files (temporary)
\`\`\`

## Installation

1. **Clone/Setup the project**:

   \`\`\`bash
   cd "d:/Project/AI PDF Chatbot"
   \`\`\`

2. **Create a virtual environment**:

   \`\`\`bash
   python -m venv venv

   # On Windows
   venv\\Scripts\\activate

   \`\`\`

3. **Install dependencies**:

   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

4. **Configure environment variables**:

   \`\`\`bash
   # Copy the example file
   cp .env.example .env

   # Edit .env and add your actual credentials:
   # - ANTHROPIC_API_KEY: Your Anthropic API key
   # - MONGODB_URL: Your MongoDB connection string
   # - PDF_SERVICE_URL: HealthOCR-Scan service URL (if using)
   \`\`\`

5. **Create required directories**:
   \`\`\`bash
   mkdir logs
   mkdir app/uploads
   \`\`\`

## Running the Server

**Development Mode** (with auto-reload):

\`\`\`bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
\`\`\`

**Production Mode**:

\`\`\`bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
\`\`\`

The API will be available at: \`http://localhost:8000\`

### API Documentation

- **Swagger UI**: \`http://localhost:8000/docs\`
- **ReDoc**: \`http://localhost:8000/redoc\`

## API Endpoints

### Health Check

\`\`\`
GET /health
\`\`\`

Returns server status and basic health information.

### Chat Endpoints

\`\`\`
POST /api/chat/message
\`\`\`

Send a message to the chatbot. Requires conversation context.

\`\`\`
POST /api/documents/upload
\`\`\`

Upload a PDF document for processing.

### Document Management

\`\`\`
GET /api/documents
\`\`\`

List all documents in a conversation.

\`\`\`
DELETE /api/documents/{document_id}
\`\`\`

Delete a document from the system.

## Configuration

### Environment Variables

Key variables in \`.env\`:

- \`ANTHROPIC_API_KEY\`: Your Claude API key (required)
- \`MONGODB_URL\`: MongoDB connection string
- \`MONGODB_DB_NAME\`: Database name (default: pdf_chatbot)
- \`PORT\`: Server port (default: 8000)
- \`ENVIRONMENT\`: dev/staging/production
- \`DEBUG\`: Enable debug mode
- \`CORS_ORIGINS\`: Allowed frontend origins
- \`MAX_UPLOAD_SIZE\`: Max file size in bytes (default: 50MB)

### File Upload

- Upload folder: \`app/uploads/\`
- Max file size: Configurable via \`MAX_UPLOAD_SIZE\` env var
- Uploaded files are temporary and managed by the service

## Logging

Logs are written to:

- **Console**: Structured JSON output
- **File**: \`logs/app.log\`

Configure log level via \`LOG_LEVEL\` environment variable.

## Integration with HealthOCR-Scan

For PDF extraction capabilities, ensure the HealthOCR-Scan service is running:

\`\`\`bash
cd ../HealthOCR-Scan
python -m uvicorn backend.src.main:app --port 8001
\`\`\`

Update \`PDF_SERVICE_URL\` in your \`.env\` file to match.

## Database Setup

### MongoDB Local Setup

If using local MongoDB:

\`\`\`bash
# Start MongoDB (if installed locally)
mongod
\`\`\`

### MongoDB Cloud Setup

Use MongoDB Atlas:

1. Create a cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Add to \`.env\`:
   \`\`\`
   MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
   \`\`\`

## Development Workflow

### Adding New Endpoints

1. Create route handler in \`app/api/routes/\`
2. Define Pydantic models in \`app/models/\`
3. Implement business logic in \`app/services/\`
4. Register router in \`app/main.py\`

### Adding New Services

1. Create service class in \`app/services/\`
2. Use dependency injection in routes
3. Add custom exceptions as needed
4. Log important events

### Database Queries

Use Motor (async MongoDB driver):

\`\`\`python
from motor.motor_asyncio import AsyncIOMotorClient
# Client is available via dependency injection
\`\`\`

## Testing

Create tests in \`tests/\` directory:

\`\`\`bash
pytest tests/ -v
\`\`\`

## Production Deployment

1. Use a production WSGI server (Gunicorn + Uvicorn):

   \`\`\`bash
   gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
   \`\`\`

2. Set appropriate environment variables:

   \`\`\`bash
   ENVIRONMENT=production
   DEBUG=False
   \`\`\`

3. Use a reverse proxy (Nginx) for SSL/TLS

4. Configure proper logging and monitoring

## Troubleshooting

### MongoDB Connection Issues

- Check \`MONGODB_URL\` in \`.env\`
- Ensure MongoDB is running
- Check network connectivity

### PDF Service Not Found

- Verify \`PDF_SERVICE_URL\` is correct
- Ensure HealthOCR-Scan service is running
- Check logs for timeout issues

### API Key Issues

- Verify \`ANTHROPIC_API_KEY\` is set correctly
- Check API key has proper permissions

### Port Already in Use

\`\`\`bash
# Change PORT in .env or use:
uvicorn app.main:app --port 8001
\`\`\`

## 📈 Progress Report

### Completed ✅
- [x] Project structure setup with clean architecture
- [x] FastAPI application initialization with CORS
- [x] Environment configuration with Pydantic Settings
- [x] MongoDB async driver (Motor) integration
- [x] API routes (health check, chat, documents)
- [x] Service layer for chat, PDF processing, RAG
- [x] RAG components (embeddings, retriever, chains)
- [x] Request/Response Pydantic models
- [x] Database models for MongoDB
- [x] Custom exception handling
- [x] JSON logging configuration
- [x] Requirements.txt with all dependencies
- [x] .env.example template
- [x] Comprehensive README documentation
- [x] .gitignore for safe repository

### In Progress 🔄
- [ ] Frontend development (React/Vue)
- [ ] Complete RAG pipeline testing
- [ ] Integration with vector store (Chroma/Pinecone)
- [ ] Unit and integration tests

### Pending ⏳
- [ ] Docker containerization
- [ ] Kubernetes deployment configuration
- [ ] CI/CD pipeline setup
- [ ] Performance optimization
- [ ] Security audit
- [ ] API rate limiting
- [ ] Authentication & authorization

### Known Limitations
- RAG pipeline requires vector store setup (Chroma/Pinecone)
- PDF extraction depends on HealthOCR-Scan service
- Currently no user authentication system
- No API rate limiting in place

---

## 🗺️ Roadmap

### Phase 1: Core Backend (Completed ✅)
- FastAPI setup and configuration
- MongoDB integration
- API route structure
- Service layer architecture
- RAG pipeline foundation

### Phase 2: Enhanced Features (Next)
- [ ] Vector store integration (Chroma/Pinecone)
- [ ] Complete RAG implementation
- [ ] User authentication & authorization
- [ ] API rate limiting
- [ ] Advanced error handling
- [ ] Request/response logging

### Phase 3: Frontend Development
- [ ] React/Vue frontend
- [ ] Chat interface UI
- [ ] Document upload interface
- [ ] Conversation history display
- [ ] Settings management

### Phase 4: Deployment & DevOps
- [ ] Docker containerization
- [ ] Docker Compose setup
- [ ] Kubernetes manifests
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Cloud deployment (AWS/GCP/Azure)

### Phase 5: Production Hardening
- [ ] Security audit & fixes
- [ ] Performance optimization
- [ ] Load testing
- [ ] Monitoring & alerting
- [ ] Backup & disaster recovery

---

`,
    image: ChatbotPic,
    language: "Python",
    variant: "editorial"
  },
  {
    title: "ConvoAI",
    category: "JavaScript",
    date: "Sep 05, 2025",
    description: "A full-stack chatbot application built with React (frontend) and Express + OpenAI API (backend).",
    url: "https://github.com/AayushBarik07/ConvoAI",
    homepageUrl: "https://convo-ai-cyan.vercel.app",
    techStack: ["React", "Tailwind", "Express.js", "OpenAI"],
    readmeContent: `# 📌 ConvoAI – Chatbot Application  

ConvoAI is a full-stack chatbot application built with **React (frontend)** and **Express + OpenAI API (backend)**.  
It allows users to send messages to an AI assistant and receive intelligent responses in real-time.  

---

## 🚀 Features  

- 💬 Real-time chatbot interface  
- 🎨 Clean UI with **React + TailwindCSS + Lucide icons**  
- ⚡ Backend powered by **Express.js** and **OpenAI API**  
- 🌍 Cross-origin support using \`cors\`  
- 🔐 Secure API key handling via \`.env\`  

---

## 🛠️ Tech Stack  

**Frontend:**  
- React (Vite)  
- TailwindCSS 

**Backend:**  
- Node.js + Express.js  
- OpenAI API (\`gpt-4\`)  
- dotenv for environment variables  
`,
    image: ConvoAIPic,
    language: "JavaScript",
    variant: "workspace"
  }
];

export default function Projects() {
  const [pinnedRepos, setPinnedRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [gridRevealed, setGridRevealed] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleScrollToCertifications = () => document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    // API call removed to prevent 401 errors.
    // We are now using the pre-extracted actual GitHub data securely bundled with the app.
    setPinnedRepos(fallbackProjects);
    setLoading(false);
  }, []);

  return (
    <section id="projects" className="relative w-full bg-[var(--electric-blue)] pt-12 pb-24 overflow-hidden min-h-screen">
      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
        
        <div className="mb-12 text-center lg:text-left">
          <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-500 uppercase select-none mb-3 inline-block">
          </span>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <h2 className="text-[clamp(3rem,8vw,6rem)] font-black uppercase leading-none tracking-tight text-white">
              FEATURED <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4F1EB] to-[#D6B05E]">PROJECTS</span>
            </h2>
            <div className="flex gap-4 justify-center lg:justify-end">
              <a
                href="https://github.com/AayushBarik07?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/40"
              >
                <span>View Full Archive</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>

        {loading ? (
          <div className="flex h-96 items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-[#F4F1EB]" />
          </div>
        ) : (
          <div className="relative mt-16 w-full">
            {!gridRevealed && pinnedRepos.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
                <ProjectMarquee projects={pinnedRepos} onReveal={() => setGridRevealed(true)} />
              </motion.div>
            )}

            {gridRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <div className="w-full flex justify-start mb-8">
                  <button
                    onClick={() => setGridRevealed(false)}
                    className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#F4F1EB] hover:border-[#F4F1EB] hover:shadow-[0_0_15px_rgba(244,241,235,0.4)]"
                  >
                    <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Carousel
                  </button>
                </div>
                <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-2 xl:gap-12">
                  {pinnedRepos.map((project, i) => (
                    <ProjectCard key={project.title} project={project} onViewProject={setSelectedProject} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}

      {/* SCROLL TO CERTIFICATIONS BUTTON */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="w-full flex justify-center mt-16 pb-8 relative z-40"
      >
        <button 
          onClick={handleScrollToCertifications}
          className="group flex items-center justify-center gap-2 w-[220px] h-[38px] bg-white text-[#063FF4] rounded-full border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg cursor-pointer hover:scale-105 hover:shadow-[0_10px_20px_rgba(255,255,255,0.15)] transition-all duration-300"
        >
          <span>SCROLL TO CERTIFICATIONS</span>
          <ArrowDown className="w-3 h-3 group-hover:translate-y-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
}
