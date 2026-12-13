import { 
  FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaGithub, FaFigma, FaGitAlt, FaDocker, FaAws, FaTheaterMasks
} from 'react-icons/fa';
import { 
  SiTypescript, SiJavascript, SiCplusplus, SiC,
  SiExpress, SiFastapi, SiPostgresql, SiMongodb, SiMysql, 
  SiTailwindcss, SiBootstrap, SiNextdotjs, SiOpenapiinitiative, SiSocketdotio, SiSqlite, SiSupabase,
  SiTerraform, SiDocker, SiGithubactions, SiPytest, SiVitest, SiGoogle,
  SiCmake, SiPostman, SiN8N, SiOpencv, SiPython, SiGooglegemini, SiOpenai,
  SiVercel, SiNetlify, SiRender, SiCanva,
  SiLeetcode, SiGeeksforgeeks, SiCodeforces
} from 'react-icons/si';
import { Webhook } from 'lucide-react';

export const languages = [
  { name: 'C++', icon: SiCplusplus, category: 'language' },
  { name: 'JavaScript', icon: SiJavascript, category: 'language' },
  { name: 'TypeScript', icon: SiTypescript, category: 'language' },
  { name: 'Python', icon: FaPython, category: 'language' },
  { name: 'SQL', icon: SiMysql, category: 'language' },
  { name: 'HTML5', icon: FaHtml5, category: 'language' },
  { name: 'CSS3', icon: FaCss3Alt, category: 'language' },
];

export const frontend = [
  { name: 'React', icon: FaReact, main: true, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, main: true, category: 'frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, category: 'frontend' },
  { name: 'Bootstrap', icon: SiBootstrap, category: 'frontend' },
];

export const backend = [
  { name: 'Node.js', icon: FaNodeJs, main: true, category: 'backend' },
  { name: 'Express.js', icon: SiExpress, category: 'backend' },
  { name: 'FastAPI', icon: SiFastapi, main: true, category: 'backend' },
  { name: 'REST APIs', icon: SiOpenapiinitiative, category: 'backend' },
  { name: 'WebSockets', icon: SiSocketdotio, category: 'backend' },
  { name: 'Webhooks', icon: Webhook, category: 'backend' },
  { name: 'PostgreSQL', icon: SiPostgresql, main: true, category: 'backend' },
  { name: 'MongoDB', icon: SiMongodb, main: true, category: 'backend' },
  { name: 'MySQL', icon: SiMysql, category: 'backend' },
  { name: 'SQLite', icon: SiSqlite, category: 'backend' },
  { name: 'Supabase', icon: SiSupabase, category: 'backend' },
];

export const cloudDevOps = [
  { name: 'AWS', icon: FaAws, main: true, category: 'cloud' },
  { name: 'Terraform', icon: SiTerraform, category: 'cloud' },
  { name: 'Docker', icon: FaDocker, main: true, category: 'cloud' },
  { name: 'Docker Compose', icon: SiDocker, category: 'cloud' },
  { name: 'GitHub Actions', icon: SiGithubactions, category: 'cloud' },
  { name: 'CI/CD', icon: SiGithubactions, category: 'cloud' },
];

export const testing = [
  { name: 'GoogleTest', icon: SiGoogle, category: 'testing' },
  { name: 'Pytest', icon: SiPytest, category: 'testing' },
  { name: 'Vitest', icon: SiVitest, category: 'testing' },
  { name: 'Playwright', icon: FaTheaterMasks, main: true, category: 'testing' },
  { name: 'ASan', icon: SiCplusplus, category: 'testing' },
  { name: 'UBSan', icon: SiCplusplus, category: 'testing' },
];

export const tools = [
  { name: 'Git', icon: FaGitAlt, category: 'tool' },
  { name: 'GitHub', icon: FaGithub, category: 'tool' },
  { name: 'CMake', icon: SiCmake, category: 'tool' },
  { name: 'Postman', icon: SiPostman, category: 'tool' },
  { name: 'n8n', icon: SiN8N, category: 'tool' },
  { name: 'OpenCV', icon: SiOpencv, category: 'tool' },
  { name: 'EasyOCR', icon: SiPython, category: 'tool' },
  { name: 'Google Gemini', icon: SiGooglegemini, category: 'tool' },
  { name: 'LLM API Integration', icon: SiOpenai, category: 'tool' },
  { name: 'Vercel', icon: SiVercel, category: 'tool' },
  { name: 'Netlify', icon: SiNetlify, category: 'tool' },
  { name: 'Render', icon: SiRender, category: 'tool' },
  { name: 'Figma', icon: FaFigma, category: 'tool' },
  { name: 'Canva', icon: SiCanva, category: 'tool' },
];

export const profiles = [
  { name: 'LeetCode', icon: SiLeetcode, rotate: '-rotate-3', link: 'https://leetcode.com/u/Aayush_Barik_07/' },
  { name: 'GeeksforGeeks', icon: SiGeeksforgeeks, rotate: 'rotate-2', link: 'https://www.geeksforgeeks.org/profile/superbp0qh' },
  { name: 'Codeforces', icon: SiCodeforces, rotate: '-rotate-2', link: 'https://codeforces.com/profile/Aayush_bk' },
  { name: 'Codolio', icon: SiC, rotate: 'rotate-3', link: 'https://codolio.com/profile/Aayush_Barik_07' },
];

export const allSkillBubbles = [
  ...languages,
  ...frontend,
  ...backend,
  ...cloudDevOps,
  ...testing,
  ...tools
];
