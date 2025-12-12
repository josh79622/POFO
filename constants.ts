
import { Translation, SiteConfig } from './types';

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyANyyLdiQ0lo2aQ8HlMhQ1mOXfmWcvIYNw",
  authDomain: "portfolio-b9cee.firebaseapp.com",
  projectId: "portfolio-b9cee",
  storageBucket: "portfolio-b9cee.firebasestorage.app",
  messagingSenderId: "124774520390",
  appId: "1:124774520390:web:1790614784d3a735215c47",
  measurementId: "G-BX027B5XD4"
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  websiteTitle: "DevPortfolio",
  avatarUrl: "", // Default empty
  showLanguageSwitcher: true, // Default to true
  heroTitle: { 
    en: "Hi, I'm a Developer.", 
    zh: "你好，我是開發者。" 
  },
  heroSubtitle: { 
    en: "I build modern web applications with a focus on user experience and performance.", 
    zh: "我專注於建構注重使用者體驗和效能的現代 Web 應用程式。" 
  },
  aboutText: {
    en: "I am a passionate frontend engineer with expertise in React, Next.js, and modern UI frameworks. I love creating beautiful and functional digital experiences.",
    zh: "我是一名充滿熱情的前端工程師，擅長 React、Next.js 和現代 UI 框架。我熱愛創造美觀且實用的數位體驗。"
  },
  skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'Firebase'],
  resumeUrl: "#",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
  email: "contact@example.com"
};

export const UI_TEXT: Translation = {
  home: { en: 'Home', zh: '首頁' },
  projects: { en: 'Projects', zh: '專案' },
  admin: { en: 'Admin', zh: '管理' },
  contact: { en: 'Contact', zh: '聯絡' },
  featured: { en: 'Featured Projects', zh: '精選專案' },
  viewAll: { en: 'View All Projects', zh: '查看所有專案' },
  readMore: { en: 'Read More', zh: '閱讀更多' },
  backToProjects: { en: 'Back to Projects', zh: '返回專案列表' },
  github: { en: 'View Code', zh: '查看程式碼' },
  demo: { en: 'Live Demo', zh: '線上演示' },
  heroTitle: { en: "Hi, I'm a Developer.", zh: "你好，我是開發者。" }, // Fallback only
  heroSubtitle: { 
    en: "I build modern web applications with a focus on user experience and performance.", 
    zh: "我專注於建構注重使用者體驗和效能的現代 Web 應用程式。" 
  }, // Fallback only
  adminTitle: { en: "Dashboard", zh: "後台管理" },
  addNew: { en: "Add New Project", zh: "新增專案" },
  edit: { en: "Edit", zh: "編輯" },
  delete: { en: "Delete", zh: "刪除" },
  save: { en: "Save", zh: "儲存" },
  cancel: { en: "Cancel", zh: "取消" },
  projectTitle: { en: "Project Title", zh: "專案標題" },
  loading: { en: "Loading...", zh: "載入中..." },
  noProjects: { en: "No projects found.", zh: "找不到專案。" },
  about: { en: "About Me", zh: "關於我" },
  aboutText: {
    en: "I am a passionate frontend engineer with expertise in React, Next.js, and modern UI frameworks. I love creating beautiful and functional digital experiences.",
    zh: "我是一名充滿熱情的前端工程師，擅長 React、Next.js 和現代 UI 框架。我熱愛創造美觀且實用的數位體驗。"
  }, // Fallback only
  contactText: {
    en: "Feel free to reach out for collaborations or just a friendly chat.",
    zh: "歡迎隨時聯絡我進行合作或交流。"
  },
  downloadResume: {
    en: "Download Resume",
    zh: "下載履歷"
  }
};

export const INITIAL_PROJECTS = [
  {
    id: '1',
    title_en: 'E-Commerce Dashboard',
    title_zh: '電商管理後台',
    desc_en: 'A comprehensive analytics dashboard for online retailers.',
    desc_zh: '為線上零售商提供的綜合分析儀表板。',
    content_en: 'This project features real-time data visualization using D3.js, user management, and sales tracking. Built with React and Firebase.',
    content_zh: '該專案具有使用 D3.js 的即時數據視覺化、使用者管理和銷售追蹤功能。使用 React 和 Firebase 構建。',
    tags: ['React', 'D3.js', 'Firebase'],
    imageUrl: 'https://picsum.photos/800/600?random=1',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    featured: true,
    createdAt: Date.now()
  },
  {
    id: '2',
    title_en: 'Social Media App',
    title_zh: '社群媒體應用',
    desc_en: 'A mobile-first social platform for connecting communities.',
    desc_zh: '一個用於連結社群的行動優先社交平台。',
    content_en: 'Features include infinite scroll, image uploading, and real-time chat. Optimized for mobile performance.',
    content_zh: '功能包括無限捲動、圖片上傳和即時聊天。針對行動裝置效能進行了最佳化。',
    tags: ['Next.js', 'Tailwind', 'Socket.io'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    githubUrl: 'https://github.com',
    featured: true,
    createdAt: Date.now() - 100000
  },
  {
    id: '3',
    title_en: 'Task Master',
    title_zh: '任務大師',
    desc_en: 'Productivity tool for managing daily tasks.',
    desc_zh: '用於管理日常任務的生產力工具。',
    content_en: 'Simple and elegant todo list application with drag-and-drop support.',
    content_zh: '簡單優雅的待辦事項列表應用程式，支援拖放操作。',
    tags: ['React', 'Redux'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    featured: false,
    createdAt: Date.now() - 200000
  }
];
