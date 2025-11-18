import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';

export function useProjects(userId: string) {
  return useQuery({
    queryKey: ['projects', userId],
    queryFn: () => apiClient.getProjects(userId),
    enabled: !!userId,
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ['project', id],
    queryFn: () => apiClient.getProject(id),
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.createProject.bind(apiClient),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      return data;
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      apiClient.updateProject(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['project', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiClient.deleteProject.bind(apiClient),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useUpdateFile(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { path: string; content: string }) =>
      apiClient.updateFile(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
  });
}

export function useModifyFileWithAi(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { filePath: string; modification: string }) =>
      apiClient.modifyFileWithAi(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project', projectId] });
    },
  });
}
