export const TIER_LIMITS = {
  FREE: {
    projects: 1,
    aiGenerations: 50,
    storage: 1024 * 1024 * 1024, // 1GB
    domains: 0,
    collaborators: 0,
  },
  STARTER: {
    projects: 3,
    aiGenerations: 500,
    storage: 5 * 1024 * 1024 * 1024, // 5GB
    domains: 1,
    collaborators: 0,
  },
  PRO: {
    projects: 10,
    aiGenerations: -1, // unlimited
    storage: 20 * 1024 * 1024 * 1024, // 20GB
    domains: -1, // unlimited
    collaborators: 5,
  },
  ENTERPRISE: {
    projects: -1, // unlimited
    aiGenerations: -1, // unlimited
    storage: -1, // unlimited
    domains: -1, // unlimited
    collaborators: -1, // unlimited
  },
} as const;

export const TIER_PRICES = {
  FREE: 0,
  STARTER: 19,
  PRO: 49,
  ENTERPRISE: 199,
} as const;

export const STRIPE_PRICE_IDS = {
  STARTER_MONTHLY: 'price_starter_monthly',
  STARTER_YEARLY: 'price_starter_yearly',
  PRO_MONTHLY: 'price_pro_monthly',
  PRO_YEARLY: 'price_pro_yearly',
  ENTERPRISE_MONTHLY: 'price_enterprise_monthly',
  ENTERPRISE_YEARLY: 'price_enterprise_yearly',
} as const;

export const TEMPLATE_CATEGORIES = [
  { id: 'ecommerce', name: 'E-commerce', icon: '🛍️' },
  { id: 'saas', name: 'SaaS Dashboard', icon: '📊' },
  { id: 'blog', name: 'Blog/CMS', icon: '📝' },
  { id: 'landing', name: 'Landing Page', icon: '🚀' },
  { id: 'admin', name: 'Admin Panel', icon: '⚙️' },
  { id: 'social', name: 'Social Network', icon: '👥' },
] as const;

export const FILE_LANGUAGES = {
  ts: 'typescript',
  tsx: 'typescript',
  js: 'javascript',
  jsx: 'javascript',
  css: 'css',
  scss: 'scss',
  json: 'json',
  md: 'markdown',
  html: 'html',
  py: 'python',
  go: 'go',
  rs: 'rust',
  sql: 'sql',
} as const;

export const USER_COLORS = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#FFA07A',
  '#98D8C8',
  '#F7DC6F',
  '#BB8FCE',
  '#85C1E2',
] as const;

export const PROJECT_STATUS_COLORS = {
  DRAFT: 'gray',
  BUILDING: 'yellow',
  READY: 'green',
  DEPLOYED: 'blue',
  ERROR: 'red',
} as const;

export const DEPLOYMENT_PLATFORMS = [
  { id: 'vercel', name: 'Vercel', icon: '▲' },
  { id: 'railway', name: 'Railway', icon: '🚂' },
  { id: 'docker', name: 'Docker', icon: '🐳' },
] as const;
