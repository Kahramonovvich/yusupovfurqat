import { CloudDownload, Email, GitHub, Instagram, LinkedIn, Telegram } from '@mui/icons-material';
import legscyHomes from '../img/Screenshot 2024-07-11 030800.png';
import plant from '../img/Screenshot 2024-07-11 035221.png';
import auto from '../img/Screenshot 2024-07-11 042001.png';
import mebelimUz from '../img/p-mebelim-uz.jpg';
import mebelimSale from '../img/p-mebelim.jpg';
import workerImg from '../img/p-worker.jpg';
import forumImg from '../img/p-forum.jpg';
import taklifImg from '../img/p-taklifnoma.jpg';

export const projects = [
  {
    id: 1,
    linkName: 'mebelim.uz',
    slug: 'https://mebelim.uz',
    description:
      'Company website of the Mebelim software ecosystem for the furniture industry: services, products, news and contacts. Bilingual (uz/ru), server-rendered, SEO-ready.',
    image: mebelimUz,
    tech: ['Next.js', 'SSR', 'SEO'],
  },
  {
    id: 2,
    linkName: 'Mebelim',
    slug: 'https://sale.mebelim.uz',
    description:
      'CRM and ERP platform for furniture business: storefront, admin panel, seller and manager dashboards, B2B version. Server-side rendered, bilingual.',
    image: mebelimSale,
    tech: ['Next.js', 'SSR', 'Tailwind', 'REST API'],
  },
  {
    id: 3,
    linkName: 'Legacy Homes',
    slug: 'https://legacy-homes.netlify.app/',
    description:
      'A modern real estate platform. Browse listings, get details, and connect with agents.',
    image: legscyHomes,
    tech: ['React.js', 'Tailwind', 'MUI'],
  },
  {
    id: 4,
    linkName: 'Plants Shop',
    slug: 'https://plantlanding.netlify.app/',
    description:
      'An e-commerce store for plant lovers: indoor plants, garden essentials, and care products.',
    image: plant,
    tech: ['React.js', 'SCSS', 'Responsive'],
  },
  {
    id: 5,
    linkName: 'Auto Essentials',
    slug: 'https://auto-essentials.netlify.app/',
    description:
      'An online store for auto accessories: seat covers, floor mats, gadgets, and tools.',
    image: auto,
    tech: ['React.js', 'JavaScript', 'CSS'],
  },
  {
    id: 6,
    linkName: 'Mebelim Worker',
    offline: true,
    description:
      'Jobs and resumes for the furniture industry: a Next.js website plus a mobile app on Expo with push notifications.',
    image: workerImg,
    tech: ['Next.js', 'Expo', 'React Native'],
  },
  {
    id: 7,
    linkName: 'Mebelim Forum',
    offline: true,
    description:
      'Event website for the Mebelim furniture business forum in Tashkent (September 2026, 250+ guests).',
    image: forumImg,
    tech: ['Next.js', 'Responsive'],
  },
  {
    id: 8,
    linkName: 'Taklifnoma',
    offline: true,
    description:
      'A wedding e-invitation with a 3D scene built on Three.js and smooth scroll-driven animation.',
    image: taklifImg,
    tech: ['Three.js', 'JavaScript', 'Vercel'],
  },
];

export const technologies = [
  {
    id: 1,
    title: 'React.js / Next.js',
    subtitle: 'Advanced',
    width: '85%',
  },
  {
    id: 2,
    title: 'JavaScript (ES6+)',
    subtitle: 'Advanced',
    width: '80%',
  },
  {
    id: 3,
    title: 'CSS / Tailwind / MUI',
    subtitle: 'Advanced',
    width: '90%',
  },
  {
    id: 4,
    title: 'HTML5 / Semantic',
    subtitle: 'Advanced',
    width: '92%',
  },
];

export const subTechno = [
  { title: 'GitHub' },
  { title: 'Redux / RTK' },
  { title: 'Framer Motion' },
  { title: 'Figma' },
  { title: 'SCSS / Sass' },
  { title: 'REST API' },
  { title: 'React Router' },
  { title: 'TypeScript' },
  { title: 'React Native / Expo' },
  { title: 'Three.js' },
  { title: 'Vercel' },
  { title: 'Responsive Design' },
  { title: 'Teamwork' },
  { title: 'Fast Learner' },
];

export const social = [
  {
    title: 'GitHub',
    slug: 'https://github.com/Kahramonovvich',
    icon: <GitHub />,
  },
  {
    title: 'LinkedIn',
    slug: 'https://www.linkedin.com/in/kahramonovvich/',
    icon: <LinkedIn />,
  },
  {
    title: 'Telegram',
    slug: 'https://t.me/kahramonovvich',
    icon: <Telegram />,
  },
  {
    title: 'Instagram',
    slug: 'https://www.instagram.com/kahramonovvich',
    icon: <Instagram />,
  },
  {
    title: 'Email',
    slug: 'mailto:furqaty263@gmail.com',
    icon: <Email />,
    footerOnly: true,
  },
  {
    title: 'Resume',
    slug: '/resume/resume.pdf',
    icon: <CloudDownload />,
    download: 'resume.pdf',
  },
];

export const navMenu = [
  { linkName: 'About', slug: '#about' },
  { linkName: 'Projects', slug: '#projects' },
  { linkName: 'Skills', slug: '#technologies' },
  { linkName: 'Contact', slug: '#contact' },
];
