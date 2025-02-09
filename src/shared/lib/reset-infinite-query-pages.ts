import { QueryClient } from '@tanstack/react-query';

export const resetInfiniteQueryPages = async (queryClient: QueryClient, queryKey: unknown[]) => {
  queryClient.setQueryData(queryKey, (oldData: any) => {
    if (!oldData) return oldData;

    return {
      pages: [],
      pageParams: [1],
    };
  });
};
