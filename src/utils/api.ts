import type { ApiResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: ApiResponse
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const apiClient = {
  async post<T = unknown>(
    endpoint: string,
    data: unknown,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new ApiError(
          result.error || `HTTP error! status: ${response.status}`,
          response.status,
          result
        );
      }

      return result;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(
        'Network error occurred',
        0,
        { success: false, error: 'Network error occurred' }
      );
    }
  },

  async get<T = unknown>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new ApiError(
          result.error || `HTTP error! status: ${response.status}`,
          response.status,
          result
        );
      }

      return result;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(
        'Network error occurred',
        0,
        { success: false, error: 'Network error occurred' }
      );
    }
  },
};