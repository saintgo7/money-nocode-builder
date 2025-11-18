import { renderHook, act } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTemplates } from './useTemplates';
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

describe('useTemplates', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches all templates successfully', async () => {
    const mockTemplates = [
      {
        id: '1',
        name: 'Blog Template',
        category: 'blog',
        description: 'A blog template',
        price: 0,
        features: ['SEO', 'Comments'],
      },
      {
        id: '2',
        name: 'E-commerce Template',
        category: 'ecommerce',
        description: 'An e-commerce template',
        price: 29,
        features: ['Cart', 'Checkout'],
      },
    ];

    (apiClient.getTemplates as jest.Mock).mockResolvedValue(mockTemplates);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates(),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isSuccess);

    expect(result.current.data).toEqual(mockTemplates);
    expect(apiClient.getTemplates).toHaveBeenCalledTimes(1);
  });

  it('fetches templates by category', async () => {
    const mockTemplates = [
      {
        id: '1',
        name: 'Blog Template',
        category: 'blog',
        description: 'A blog template',
        price: 0,
        features: ['SEO'],
      },
    ];

    (apiClient.getTemplates as jest.Mock).mockResolvedValue(mockTemplates);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates({ category: 'blog' }),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isSuccess);

    expect(result.current.data).toEqual(mockTemplates);
    expect(apiClient.getTemplates).toHaveBeenCalledWith({ category: 'blog' });
  });

  it('handles error state', async () => {
    const mockError = new Error('Failed to fetch templates');
    (apiClient.getTemplates as jest.Mock).mockRejectedValue(mockError);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates(),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isError);

    expect(result.current.error).toBeDefined();
  });

  it('shows loading state initially', () => {
    (apiClient.getTemplates as jest.Mock).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    const { result } = renderHook(() => useTemplates(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('refetches templates on demand', async () => {
    const mockTemplates = [
      {
        id: '1',
        name: 'Blog Template',
        category: 'blog',
        description: 'A blog template',
        price: 0,
        features: ['SEO'],
      },
    ];

    (apiClient.getTemplates as jest.Mock).mockResolvedValue(mockTemplates);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates(),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isSuccess);

    expect(apiClient.getTemplates).toHaveBeenCalledTimes(1);

    await act(async () => {
      await result.current.refetch();
    });

    expect(apiClient.getTemplates).toHaveBeenCalledTimes(2);
  });
});

describe('useTemplate', () => {
  it('fetches single template successfully', async () => {
    const mockTemplate = {
      id: '1',
      name: 'Blog Template',
      category: 'blog',
      description: 'A blog template',
      price: 0,
      features: ['SEO', 'Comments'],
    };

    (apiClient.getTemplate as jest.Mock).mockResolvedValue(mockTemplate);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates({ templateId: '1' }),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isSuccess);

    expect(result.current.data).toEqual(mockTemplate);
    expect(apiClient.getTemplate).toHaveBeenCalledWith('1');
  });

  it('handles not found error', async () => {
    const mockError = new Error('Template not found');
    (apiClient.getTemplate as jest.Mock).mockRejectedValue(mockError);

    const { result, waitFor: waitForHook } = renderHook(
      () => useTemplates({ templateId: '999' }),
      { wrapper: createWrapper() }
    );

    await waitForHook(() => result.current.isError);

    expect(result.current.error).toBeDefined();
  });
});
