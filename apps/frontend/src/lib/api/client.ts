import axios, { AxiosInstance } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          this.clearToken();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('token');
  }

  private setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('token', token);
  }

  private clearToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('token');
  }

  // Auth
  async register(data: { email: string; password: string; name?: string }) {
    const response = await this.client.post('/auth/register', data);
    this.setToken(response.data.token);
    return response.data;
  }

  async login(data: { email: string; password: string }) {
    const response = await this.client.post('/auth/login', data);
    this.setToken(response.data.token);
    return response.data;
  }

  async logout() {
    this.clearToken();
  }

  // Projects
  async createProject(data: {
    name: string;
    description?: string;
    template: string;
    prompt: string;
    userId: string;
  }) {
    const response = await this.client.post('/projects', data);
    return response.data;
  }

  async getProjects(userId: string) {
    const response = await this.client.get(`/projects?userId=${userId}`);
    return response.data;
  }

  async getProject(id: string) {
    const response = await this.client.get(`/projects/${id}`);
    return response.data;
  }

  async updateProject(id: string, data: { name?: string; description?: string }) {
    const response = await this.client.put(`/projects/${id}`, data);
    return response.data;
  }

  async deleteProject(id: string) {
    await this.client.delete(`/projects/${id}`);
  }

  async updateFile(projectId: string, data: { path: string; content: string }) {
    const response = await this.client.put(`/projects/${projectId}/files`, data);
    return response.data;
  }

  async deleteFile(projectId: string, path: string) {
    await this.client.delete(`/projects/${projectId}/files/${path}`);
  }

  async modifyFileWithAi(projectId: string, data: { filePath: string; modification: string }) {
    const response = await this.client.post(`/projects/${projectId}/modify`, data);
    return response.data;
  }

  // AI
  async generateApp(data: { prompt: string; template: string; features?: string[] }) {
    const response = await this.client.post('/ai/generate', data);
    return response.data;
  }

  async modifyCode(data: { filePath: string; currentCode: string; modification: string }) {
    const response = await this.client.post('/ai/modify', data);
    return response.data;
  }

  async explainCode(data: { code: string; language: string }) {
    const response = await this.client.post('/ai/explain', data);
    return response.data;
  }

  async generateSchema(data: { description: string }) {
    const response = await this.client.post('/ai/schema', data);
    return response.data;
  }

  // Templates
  async getTemplates(category?: string) {
    const url = category ? `/templates?category=${category}` : '/templates';
    const response = await this.client.get(url);
    return response.data;
  }

  async getTemplate(id: string) {
    const response = await this.client.get(`/templates/${id}`);
    return response.data;
  }

  async purchaseTemplate(templateId: string, userId: string) {
    const response = await this.client.post(`/templates/${templateId}/purchase`, { userId });
    return response.data;
  }

  // Deployment
  async deployToVercel(data: { projectId: string; projectName: string }) {
    const response = await this.client.post('/deployment/vercel', data);
    return response.data;
  }

  async getDeployments(projectId: string) {
    const response = await this.client.get(`/deployment/project/${projectId}`);
    return response.data;
  }

  async getDeploymentStatus(deploymentId: string) {
    const response = await this.client.get(`/deployment/${deploymentId}`);
    return response.data;
  }
}

export const apiClient = new ApiClient();
