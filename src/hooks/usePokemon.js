import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

// can use dot env to avoid exposing dbase url 
const POKEMON_API_BASE = 'https://pokeapi.co/api/v2';

export const usePokemonList = () => {
  return useInfiniteQuery({
    queryKey: ['pokemon-list'],
    queryFn: async ({ pageParam = 0 }) => {
      const response = await fetch(`${POKEMON_API_BASE}/pokemon?limit=6&offset=${pageParam}`);
      if (!response.ok) {
        throw new Error('Failed to fetch Pokemon list');
      }
      return response.json();
    },
    getNextPageParam: (lastPage, pages) => {
      const totalFetched = pages.length * 6;
      return lastPage.next ? totalFetched : undefined;
    },
    initialPageParam: 0,
  });
};

export const usePokemonDetails = (name) => {
  return useQuery({
    queryKey: ['pokemon', name],
    queryFn: async () => {
      const response = await fetch(`${POKEMON_API_BASE}/pokemon/${name}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch Pokemon: ${name}`);
      }
      return response.json();
    },
  });
};