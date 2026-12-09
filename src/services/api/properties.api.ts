import { apiClient } from './client';
import type { Villa, VillaFilterParams } from '@/types/property';

export const propertiesApi = {
  getAll: async (params?: VillaFilterParams): Promise<Villa[]> => {
    const response = await apiClient.get<Villa[]>('/properties', { params });
    return response.data;
  },

  getBySlug: async (slug: string): Promise<Villa> => {
    const response = await apiClient.get<Villa>(`/properties/${slug}`);
    return response.data;
  },
};
