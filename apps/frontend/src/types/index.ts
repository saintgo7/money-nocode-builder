export interface User {
  id: string;
  email: string;
  name?: string;
  tier: 'FREE' | 'STARTER' | 'PRO' | 'ENTERPRISE';
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  template: string;
  status: 'DRAFT' | 'BUILDING' | 'READY' | 'DEPLOYED' | 'ERROR';
  userId: string;
  createdAt: string;
  updatedAt: string;
  files?: File[];
  deployments?: Deployment[];
  _count?: {
    files: number;
    deployments: number;
  };
}

export interface File {
  id: string;
  path: string;
  content: string;
  language: string;
  size: number;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  preview?: string;
  price: number;
  featured: boolean;
  authorId?: string;
  author?: {
    id: string;
    name?: string;
    image?: string;
  };
  createdAt: string;
  updatedAt: string;
  _count?: {
    purchases: number;
  };
}

export interface Deployment {
  id: string;
  url: string;
  platform: string;
  status: 'PENDING' | 'BUILDING' | 'READY' | 'ERROR' | 'CANCELED';
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  stripePriceId?: string;
  stripeCurrentPeriodEnd?: string;
  status: 'ACTIVE' | 'CANCELED' | 'PAST_DUE' | 'PAUSED';
  createdAt: string;
  updatedAt: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

export interface GenerationResult {
  files: {
    path: string;
    content: string;
    language: string;
    description?: string;
  }[];
  dependencies: Record<string, string>;
  instructions: string;
  databaseSchema?: string;
  apiRoutes?: string[];
}
