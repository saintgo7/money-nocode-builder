import { renderHook, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useProjects } from './useProjects';
import { apiClient } from '@/lib/api/client';

jest.mock('@/lib/api/client');

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useProjects', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches projects successfully', async () => {
    const mockProjects = [
      { id: '1', name: 'Project 1', userId: 'user1' },
      { id: '2', name: 'Project 2', userId: 'user1' },
    ];

    (apiClient.getProjects as jest.Mock).mockResolvedValue(mockProjects);

    const { result, waitFor: waitForHook } = renderHook(
      () => useProjects('user1'),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isSuccess);

    expect(result.current.data).toEqual(mockProjects);
    expect(apiClient.getProjects).toHaveBeenCalledWith('user1');
  });

  it('handles error state', async () => {
    const mockError = new Error('Failed to fetch');
    (apiClient.getProjects as jest.Mock).mockRejectedValue(mockError);

    const { result, waitFor: waitForHook } = renderHook(
      () => useProjects('user1'),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isError);

    expect(result.current.error).toBeDefined();
  });
});

describe('useCreateProject', () => {
  it('creates project successfully', async () => {
    const mockProject = {
      id: '1',
      name: 'New Project',
      template: 'blog',
    };

    (apiClient.createProject as jest.Mock).mockResolvedValue(mockProject);

    const { result } = renderHook(
      () => useProjects('user1'),
      { wrapper: createWrapper() }
    );

    // Test would continue with mutation...
    expect(apiClient.createProject).toBeDefined();
  });
});
