/**
 * API Service Configuration
 */

// If deployed on Vercel, API endpoints are served from /api relative to the domain.
// In local dev, Vite can proxy this or we can hit the server directly.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export interface StrengthItem {
  title: string;
  description: string;
}

export interface Recommendation {
  priority: 'High' | 'Medium' | 'Low';
  message: string;
}

export interface QuickInsight {
  type: 'positive' | 'negative' | 'neutral';
  text: string;
}

export interface AIAnalysis {
  executiveSummary: string;
  strengths: StrengthItem[];
  areasForImprovement: StrengthItem[];
  recommendations: Recommendation[];
  quickInsights: QuickInsight[];
}

export const api = {
  get: async <T>(endpoint: string, options?: FetchOptions): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    return response.json();
  },

  post: async <T>(endpoint: string, data: any, options?: FetchOptions): Promise<T> => {
    const isFormData = data instanceof FormData;
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      method: 'POST',
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...options?.headers,
      },
      body: isFormData ? data : JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    return response.json();
  },

  analyzeWithAI: async (resumeText: string, atsResults: any, jobDescription?: string): Promise<AIAnalysis> => {
    // Uses the Vercel serverless function
    return api.post<AIAnalysis>('/analyze-resume', { resumeText, atsResults, jobDescription });
  }
};
