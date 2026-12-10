import { FaReact, FaNodeJs, FaGitAlt, FaJava } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiJavascript,
  SiMongodb,
  SiFirebase,
  SiTailwindcss,
  SiExpress,
  SiSocketdotio,
  SiWebrtc,
  SiVite,
  SiVercel,
  SiRazorpay,
  SiCloudinary,
  SiPostman,
} from 'react-icons/si';

export const heroSkillBadges = [
  { name: 'React', emoji: '⚛️', color: '#61DAFB', percent: '95%' },
  { name: 'Node.js', emoji: '🟢', color: '#339933', percent: '90%' },
  { name: 'Express.js', emoji: '⚡', color: '#10B981', percent: '90%' },
  { name: 'MongoDB', emoji: '🍃', color: '#47A248', percent: '88%' },
  { name: 'JavaScript', emoji: '🟨', color: '#F7DF1E', percent: '95%' },
  { name: 'Next.js', emoji: '▲', color: '#94A3B8', percent: '85%' },
  { name: 'Tailwind CSS', emoji: '🎨', color: '#06B6D4', percent: '92%' },
  { name: 'Socket.io', emoji: '🔌', color: '#10B981', percent: '88%' },
  { name: 'WebRTC', emoji: '📹', color: '#0EA5E9', percent: '85%' },
  { name: 'Razorpay', emoji: '💳', color: '#3B82F6', percent: '85%' },
  { name: 'Cloudinary', emoji: '☁️', color: '#6366F1', percent: '85%' },
  { name: 'Git & GitHub', emoji: '🌿', color: '#F05032', percent: '90%' },
];

export const skillCategories = [
  {
    key: 'frontend',
    title: 'Frontend & Real-Time',
    description: 'Building responsive interfaces and real-time P2P/AI web experiences',
    skills: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Vite', icon: SiVite, color: '#646CFF' },
      { name: 'Recharts', icon: FaReact, color: '#10B981' },
      { name: 'Socket.io', icon: SiSocketdotio, color: '#34D399' },
      { name: 'WebRTC', icon: SiWebrtc, color: '#0EA5E9' },
      { name: 'WaveSurfer.js', icon: SiJavascript, color: '#818CF8' },
    ],
  },
  {
    key: 'backend',
    title: 'Backend, Databases & Languages',
    description: 'Scalable REST APIs, data aggregation pipelines, and core programming',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#10B981' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'REST APIs', icon: SiPostman, color: '#0EA5E9' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Java', icon: FaJava, color: '#F89820' },
      { name: 'C', icon: SiJavascript, color: '#38BDF8' },
      { name: 'SQL', icon: SiMongodb, color: '#818CF8' },
    ],
  },
  {
    key: 'tools',
    title: 'DevOps, Tools & Integrations',
    description: 'Payments, cloud media, deployment, and API testing workflows',
    skills: [
      { name: 'Git & GitHub', icon: FaGitAlt, color: '#F05032' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Cloudinary', icon: SiCloudinary, color: '#3448C5' },
      { name: 'Razorpay', icon: SiRazorpay, color: '#3395FF' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
      { name: 'MongoDB Atlas', icon: SiMongodb, color: '#47A248' },
      { name: 'Google Gemini API', icon: SiNextdotjs, color: '#38BDF8' },
    ],
  },
];
