import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';

export function useTemplates(category?: string) {
  return useQuery({
    queryKey: ['templates', category],
    queryFn: () => apiClient.getTemplates(category),
  });
}

export function useTemplate(id: string) {
  return useQuery({
    queryKey: ['template', id],
    queryFn: () => apiClient.getTemplate(id),
    enabled: !!id,
  });
}

export function usePurchaseTemplate() {
  return useMutation({
    mutationFn: ({ templateId, userId }: { templateId: string; userId: string }) =>
      apiClient.purchaseTemplate(templateId, userId),
  });
}
