/**
 * API Client - StoryVerse Backend Integration
 * 
 * All API calls go through NestJS backend.
 * Security: App NEVER calls n8n directly.
 */

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.storyverse.app';

interface ApiResponse<T> {
  data: T;
  error?: string;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { data };
  } catch (error) {
    return {
      data: null as T,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// AR Resolution
export interface ARResolveResponse {
  targetKey: string;
  physicalWidth: number;
  physicalHeight: number;
  videoUrl: string;
  version: string;
  locale: string;
}

export async function resolveAR(bookId: string): Promise<ApiResponse<ARResolveResponse>> {
  return request<ARResolveResponse>(`/v1/ar/resolve?bookId=${encodeURIComponent(bookId)}`);
}

// Library
export interface Book {
  id: string;
  title: string;
  theme: string;
  coverUrl?: string;
  isUnlocked: boolean;
}

export async function getLibrary(): Promise<ApiResponse<Book[]>> {
  return request<Book[]>('/v1/library');
}

// AR Events
export type AREventType = 'scanStarted' | 'targetFound' | 'videoStarted' | 'videoCompleted';

export interface AREvent {
  type: AREventType;
  bookId: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export async function trackAREvent(event: AREvent): Promise<ApiResponse<{ success: boolean }>> {
  return request<{ success: boolean }>('/v1/ar/events', {
    method: 'POST',
    body: JSON.stringify(event),
  });
}

// Render Jobs (n8n personalization)
export interface RenderJob {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  assets?: RenderAsset[];
}

export interface RenderAsset {
  id: string;
  url: string;
  type: 'preview' | 'final';
  version: string;
  locale: string;
}

export async function createRenderPreview(
  bookId: string,
  childId: string
): Promise<ApiResponse<{ jobId: string }>> {
  return request<{ jobId: string }>('/v1/renders/previews', {
    method: 'POST',
    body: JSON.stringify({ bookId, childId }),
  });
}

export async function getRenderJob(jobId: string): Promise<ApiResponse<RenderJob>> {
  return request<RenderJob>(`/v1/renders/${jobId}`);
}

export default {
  resolveAR,
  getLibrary,
  trackAREvent,
  createRenderPreview,
  getRenderJob,
};

