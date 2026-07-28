/* ================================================
   PORTFOLIO DATA LAYER — data.js
   Shared between main site and admin panel.
   Stores defaults; overrides from localStorage.
   ================================================ */

'use strict';

const STORAGE_KEY = 'portfolio_data';
const API_BASE_URL = 'https://radiant-sprinkles-9f2b07.netlify.app/api';

const DEFAULT_DATA = {
  about: {
    name: 'Moh Aakib Kachchhi',
    title: 'Software Developer',
    summary: `Software Developer skilled in PHP, Laravel, CodeIgniter, WordPress, WooCommerce, and Shopify. Experienced in building responsive, high-performance web applications with strong focus on UI/UX, API integrations, and client-focused solutions.`,
    introHtml: `Hi, I'm <span class="highlight">Moh Aakib Kachchhi</span> — a passionate Software Developer based in <span class="highlight">Pune, Maharashtra</span>.`,
    bio1: `I specialize in building robust, scalable web applications and AI-powered solutions. With a strong foundation in PHP, Laravel, and CodeIgniter on the backend, and React, Flutter on the frontend, I deliver end-to-end digital experiences that are both beautiful and performant.`,
    bio2: `Currently at Amacle Technologies, I build full-stack features with Node.js, MongoDB & React while developing CNN and Transformer-based AI models. I'm driven by the intersection of elegant design and cutting-edge technology.`,
    location: 'Pune, Maharashtra, India',
    email: 'aakibkachchi@gmail.com',
    phone: '+91 9881302788',
    degree: 'MCA – Computer Applications',
    yearsExp: 4,
    projectCount: 10,
    techCount: 20,
  },

  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/aakib-kachchhi-644880249/',
    github: 'https://github.com/aakib291',
    instagram: 'https://www.instagram.com/aakib_memon_10/',
    email: 'aakibkachchi@gmail.com',
  },

  experience: [
    {
      id: 'exp-1',
      jobTitle: 'Software Developer',
      company: 'Amacle Technologies, Pune',
      duration: 'May 2026 – Present',
      side: 'left',
      points: [
        'Build full-stack features using Node.js, MongoDB, and React.js for client applications',
        'Develop and fine-tune CNN and Transformer-based models in Python for AI-driven functionality',
        'Contribute to interactive, game-based application development using Unity Hub',
        'Support e-commerce platform development and customization using Medusa',
      ],
      techTags: ['Node.js', 'React', 'MongoDB', 'Python', 'CNN', 'Unity', 'Medusa'],
    },
    {
      id: 'exp-2',
      jobTitle: 'Software Developer',
      company: 'Regalar Tech Pvt. Ltd., Pune',
      duration: 'Mar 2023 – Apr 2024',
      side: 'right',
      points: [
        'UI improvements contributed to a 20% rise in user engagement',
        'Built PHP/CodeIgniter applications using reusable modules; reduced coding time by 30%',
        'Enhanced interactive UI elements with JavaScript; boosted user satisfaction by 15%',
        'Developed WordPress websites tailored to client requirements; improved performance by 25%',
      ],
      techTags: ['PHP', 'CodeIgniter', 'JavaScript', 'WordPress'],
    },
    {
      id: 'exp-3',
      jobTitle: 'Web Development Intern',
      company: 'Flymingo Tech, Pune',
      duration: 'Jul 2022 – Dec 2022',
      side: 'left',
      points: [
        'Developed 70+ APIs in Laravel and integrated REST APIs',
        'Created CodeIgniter 3 & 4 sites; increased efficiency by 60%',
        'Designed responsive front-end with Bootstrap & JS — 98% mobile compatible',
      ],
      techTags: ['Laravel', 'CodeIgniter', 'REST APIs', 'Bootstrap', 'jQuery'],
    },
  ],

  skills: [
    {
      id: 'skill-1',
      category: 'Languages & Frameworks',
      icon: '⚡',
      tags: ['PHP', 'Laravel', 'JavaScript', 'CodeIgniter', 'AJAX', 'Python (Flask)', 'Node.js', 'Dart'],
    },
    {
      id: 'skill-2',
      category: 'Frontend',
      icon: '🎨',
      tags: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'React', 'Flutter'],
    },
    {
      id: 'skill-3',
      category: 'Backend & Database',
      icon: '🗄️',
      tags: ['MySQL', 'MongoDB', 'PostgreSQL', 'RESTful APIs', 'API Integration'],
    },
    {
      id: 'skill-4',
      category: 'CMS & Platforms',
      icon: '🛒',
      tags: ['WordPress', 'Shopify', 'WooCommerce', 'Medusa'],
    },
    {
      id: 'skill-5',
      category: 'Tools & DevOps',
      icon: '🛠️',
      tags: ['Git', 'GitHub', 'AWS', 'EC2', 'Nginx', 'Unity Hub'],
    },
    {
      id: 'skill-6',
      category: 'AI & Automation',
      icon: '🤖',
      tags: ['Claude AI', 'n8n', 'CNN', 'Transformers', 'AI Workflow'],
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'Hospital Management System',
      description: 'Full-stack hospital management system to streamline patient records, appointments, EHRs, and administrative workflows — improving operational efficiency and healthcare delivery.',
      tags: ['Full-Stack', 'PHP', 'MySQL', 'Laravel'],
      type: 'Web App',
      video: 'Screencast from 2026-07-22 13-49-44.webm',
      liveUrl: '',
      liveBadge: '',
    },
    {
      id: 'proj-2',
      title: 'Ramvillas Resort',
      description: 'User-friendly hotel booking platform with seamless functionality and intuitive UI, enhancing accessibility and customer experience in online reservations.',
      tags: ['Hotel Booking', 'PHP', 'UI/UX'],
      type: 'Web App',
      video: 'Screencast from 2026-07-25 11-51-18.webm',
      liveUrl: '',
      liveBadge: '',
    },
    {
      id: 'proj-3',
      title: 'Hikmah Store',
      description: 'E-commerce platform for spiritual products with intuitive UI and smooth user experience to improve engagement and customer satisfaction.',
      tags: ['E-Commerce', 'WooCommerce', 'WordPress'],
      type: 'E-Commerce',
      video: 'Screencast from 2026-07-25 12-00-26.webm',
      liveUrl: '',
      liveBadge: '',
    },
    {
      id: 'proj-4',
      title: 'Helix Architect',
      description: 'High-performance architectural portfolio website using GSAP and Splide.js, delivering smooth animations, responsive design, and optimized performance across devices.',
      tags: ['GSAP', 'Splide.js', 'Animation', 'Portfolio'],
      type: 'Portfolio',
      video: 'Screencast from 2026-07-25 12-16-41.webm',
      liveUrl: '',
      liveBadge: '',
    },
    {
      id: 'proj-5',
      title: 'Healthcare Booking API',
      description: 'RESTful healthcare appointment booking system built with Laravel. Implemented secure authentication, conflict-prevention scheduling, and deployed on AWS EC2 with Nginx and PHP-FPM.',
      tags: ['Laravel', 'REST API', 'AWS EC2', 'Nginx'],
      type: 'API',
      video: '',
      liveUrl: '',
      liveBadge: 'Live on AWS',
    },
    {
      id: 'proj-6',
      title: 'Islamic Legacy App',
      description: 'Scalable Islamic mobile app using Flutter and Python Flask. Features prayer times, Quran access, daily knowledge. Deployed on Amazon EC2 — achieved 1000+ downloads with consistent engagement.',
      tags: ['Flutter', 'Flask', 'Python', 'AWS EC2', 'Mobile'],
      type: 'Mobile App',
      video: '',
      liveUrl: '',
      liveBadge: '1000+ Downloads',
    },
  ],

  education: [
    {
      id: 'edu-1',
      degree: "Master's in Computer Applications (MCA)",
      institution: 'Asma Institute of Management, Pune',
      duration: 'Aug 2023 – Jun 2025',
      grade: 'CGPA: 7.5 / 10.0',
      icon: '🎓',
    },
    {
      id: 'edu-2',
      degree: "Bachelor's in Computer Applications (BCA)",
      institution: 'Abeeda Inamdar Senior College, Pune',
      duration: 'Aug 2020 – Jun 2023',
      grade: 'CGPA: 7.5 / 10.0',
      icon: '🏛️',
    },
    {
      id: 'edu-3',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Mahatma Gandhi Jr. College, Varangaon',
      duration: 'Apr 2019 – Jun 2020',
      grade: 'Percentage: 68.62%',
      icon: '📚',
    },
  ],

  roles: [
    'Software Developer',
    'Full Stack Engineer',
    'Laravel Expert',
    'React Developer',
    'Mobile App Developer',
    'AI / ML Enthusiast',
  ],
};

// ===== DATA API =====
const PortfolioData = {
  /** Get merged data (defaults + API overrides) */
  async load() {
    try {
      const response = await fetch(`${API_BASE_URL}/data`);
      if (response.ok) {
        const parsed = await response.json();
        if (Object.keys(parsed).length > 0) {
          // Deep merge: saved overrides defaults
          return this._deepMerge(structuredClone(DEFAULT_DATA), parsed);
        }
      }
    } catch (e) {
      console.warn('PortfolioData: Could not load from API', e);
    }
    return structuredClone(DEFAULT_DATA);
  },

  /** Save full data object to API */
  async save(data) {
    try {
      const response = await fetch(`${API_BASE_URL}/data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response.ok;
    } catch (e) {
      console.error('PortfolioData: Could not save', e);
      return false;
    }
  },

  /** Reset to defaults */
  async reset() {
    return this.save({});
  },

  /** Export data as JSON string */
  async exportJSON() {
    const data = await this.load();
    return JSON.stringify(data, null, 2);
  },

  /** Import data from JSON string */
  async importJSON(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      return await this.save(data);
    } catch (e) {
      console.error('PortfolioData: Invalid JSON', e);
      return false;
    }
  },

  /** Simple deep merge helper */
  _deepMerge(target, source) {
    for (const key of Object.keys(source)) {
      if (
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key]) &&
        target[key] &&
        typeof target[key] === 'object' &&
        !Array.isArray(target[key])
      ) {
        this._deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    }
    return target;
  },
};

// List of available video files (for the admin to pick from)
const AVAILABLE_VIDEOS = [
  'Screencast from 2026-07-22 13-49-44.webm',
  'Screencast from 2026-07-25 11-51-18.webm',
  'Screencast from 2026-07-25 12-00-26.webm',
  'Screencast from 2026-07-25 12-16-41.webm',
];
