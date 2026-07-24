import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaHtml5, FaCss3Alt, FaGithub, FaFigma, FaVuejs, FaGitAlt
} from 'react-icons/fa';
import { 
  SiTypescript, SiJavascript, SiCplusplus, SiC, SiGraphql, 
  SiExpress, SiFastapi, SiPostgresql, SiMongodb, SiMysql, 
  SiApache, SiTailwindcss, SiRedux, SiVite, SiBootstrap, SiExpo, SiReactrouter, SiReacthookform, SiReactquery,
  SiVercel, SiNetlify, SiRender, SiCanva, SiNodemon,
  SiLeetcode, SiGeeksforgeeks, SiCodeforces
} from 'react-icons/si';

export const languages = [
  { name: 'C', icon: SiC, category: 'language' },
  { name: 'C++', icon: SiCplusplus, category: 'language' },
  { name: 'JavaScript', icon: SiJavascript, category: 'language' },
  { name: 'TypeScript', icon: SiTypescript, category: 'language' },
  { name: 'Python', icon: FaPython, category: 'language' },
  { name: 'Java', icon: FaJava, category: 'language' },
  { name: 'HTML5', icon: FaHtml5, category: 'language' },
  { name: 'CSS3', icon: FaCss3Alt, category: 'language' },
  { name: 'GraphQL', icon: SiGraphql, category: 'language' },
];

export const frontend = [
  { name: 'React', icon: FaReact, main: true, category: 'frontend' },
  { name: 'React Native', icon: FaReact, category: 'frontend' },
  { name: 'React Query', icon: SiReactquery, category: 'frontend' },
  { name: 'React Router', icon: SiReactrouter, category: 'frontend' },
  { name: 'React Hook Form', icon: SiReacthookform, category: 'frontend' },
  { name: 'Vue.js', icon: FaVuejs, category: 'frontend' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, category: 'frontend' },
  { name: 'Redux', icon: SiRedux, category: 'frontend' },
  { name: 'Vite', icon: SiVite, category: 'frontend' },
  { name: 'Bootstrap', icon: SiBootstrap, category: 'frontend' },
  { name: 'Expo', icon: SiExpo, category: 'frontend' },
];

export const backend = [
  { name: 'Node.js', icon: FaNodeJs, main: true, category: 'backend' },
  { name: 'Express.js', icon: SiExpress, category: 'backend' },
  { name: 'FastAPI', icon: SiFastapi, main: true, category: 'backend' },
  { name: 'PostgreSQL', icon: SiPostgresql, main: true, category: 'backend' },
  { name: 'MongoDB', icon: SiMongodb, main: true, category: 'backend' },
  { name: 'MySQL', icon: SiMysql, category: 'backend' },
  { name: 'Apache', icon: SiApache, category: 'backend' },
  { name: 'Nodemon', icon: SiNodemon, category: 'backend' },
];

export const tools = [
  { name: 'Git', icon: FaGitAlt, category: 'tool' }, 
  { name: 'GitHub', icon: FaGithub, category: 'tool' },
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
  ...tools
];
