import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/auth';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api',
});

// Request deduplication cache for GET requests
const pendingRequests = new Map<string, Promise<any>>();

// Response cache for GET requests (5 minute TTL)
const responseCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Generate cache key from request config
function getCacheKey(config: InternalAxiosRequestConfig): string {
  return `${config.method}:${config.url}:${JSON.stringify(config.params ?? {})}`;
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const auth = useAuthStore();
  if (auth?.accessToken) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${auth.accessToken}`;
  }

  // Check cache for GET requests
  if (config.method === 'get') {
    const cacheKey = getCacheKey(config);
    const cached = responseCache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      // Return cached response by rejecting with special marker
      return Promise.reject({
        config,
        fromCache: true,
        cachedData: cached.data,
      });
    }

    // Check for pending requests to deduplicate
    if (pendingRequests.has(cacheKey)) {
      return Promise.reject({
        config,
        isDuplicate: true,
        pendingPromise: pendingRequests.get(cacheKey),
      });
    }
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    // Cache successful GET responses
    if (response.config.method === 'get') {
      const cacheKey = getCacheKey(response.config as InternalAxiosRequestConfig);
      responseCache.set(cacheKey, {
        data: response.data,
        timestamp: Date.now(),
      });
      pendingRequests.delete(cacheKey);
    }
    return response;
  },
  async (error) => {
    // Handle cached responses
    if (error.fromCache) {
      return Promise.resolve({
        data: error.cachedData,
        status: 200,
        statusText: 'OK (cached)',
        headers: {},
        config: error.config,
        fromCache: true,
      });
    }

    // Handle deduplicated requests
    if (error.isDuplicate) {
      try {
        const response = await error.pendingPromise;
        return response;
      } catch (e) {
        return Promise.reject(e);
      }
    }

    const auth = useAuthStore();
    const originalRequest = error.config;

    // Track pending GET request
    if (originalRequest?.method === 'get' && error.response?.status !== 401) {
      const cacheKey = getCacheKey(originalRequest as InternalAxiosRequestConfig);
      if (!pendingRequests.has(cacheKey)) {
        const promise = api(originalRequest);
        pendingRequests.set(cacheKey, promise);
        try {
          return await promise;
        } catch (e) {
          pendingRequests.delete(cacheKey);
          throw e;
        }
      }
    }

    // Handle token refresh for 401 errors
    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      auth?.canAttemptRefresh
    ) {
      originalRequest._retry = true;
      try {
        await auth.refreshSession();
        return api(originalRequest);
      } catch (refreshError) {
        auth.logout();
        // Clear caches on logout
        clearCache();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

// Utility function to clear all caches
export const clearCache = (): void => {
  responseCache.clear();
  pendingRequests.clear();
};

// Utility function to clear specific cache entry
export const clearCacheEntry = (config: InternalAxiosRequestConfig): void => {
  const cacheKey = getCacheKey(config);
  responseCache.delete(cacheKey);
  pendingRequests.delete(cacheKey);
};

// Utility function to invalidate cache patterns
export const invalidateCache = (pattern: string): void => {
  for (const key of responseCache.keys()) {
    if (key.includes(pattern)) {
      responseCache.delete(key);
    }
  }
};

declare module 'axios' {
  export interface AxiosRequestConfig {
    _retry?: boolean;
  }
}

export default api;

