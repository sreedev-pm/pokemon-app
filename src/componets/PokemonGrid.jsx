import React, { useEffect, useRef, useState } from 'react';
import { usePokemonList, usePokemonDetails } from '../hooks/usePokemon';
import { addToCollection, loadCollection } from '../utils/storage';
import PokemonCard from './PokemonCard';
import LoadingSpinner from './LoadingSpinner';

const PokemonGrid = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = usePokemonList();
  
  const [collection, setCollection] = useState(() => loadCollection());
  const observerTarget = useRef(null);

  useEffect(() => {
    const element = observerTarget.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => observer.unobserve(element);
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const handleAddToCollection = (pokemon) => {
    const newCollection = addToCollection(pokemon);
    setCollection(newCollection);
  };

  const allPokemonNames = data?.pages.flatMap(page => page.results.map(p => p.name)) || [];

  if (isLoading) {
    return (
      <div className="min-h-96">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-lg">Failed to load Pokemon. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Discover Pokemon</h2>
        <p className="text-gray-600">Scroll down to discover more Pokemon and add them to your collection!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allPokemonNames.map((name) => (
          <PokemonDetailCard
            key={name}
            pokemonName={name}
            collection={collection}
            onAddToCollection={handleAddToCollection}
          />
        ))}
      </div>

      <div ref={observerTarget} className="py-4">
        {isFetchingNextPage && <LoadingSpinner />}
        {!hasNextPage && allPokemonNames.length > 0 && (
          <div className="text-center text-gray-500">
            <p>You've discovered all Pokemon! </p>
          </div>
        )}
      </div>
    </div>
  );
};

const PokemonDetailCard = ({ pokemonName, collection, onAddToCollection }) => {
  const { data: pokemon, isLoading, error } = usePokemonDetails(pokemonName);
  const isInCollection = pokemon && collection.some(p => p.id === pokemon.id);

  const handleAdd = () => {
    if (pokemon) {
      onAddToCollection({ ...pokemon});
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg h-80 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="bg-white rounded-xl shadow-lg h-80 flex items-center justify-center">
        <p className="text-red-500">Failed to load</p>
      </div>
    );
  }

  return (
    <PokemonCard
      pokemon={pokemon}
      onAddToCollection={handleAdd}
      isInCollection={isInCollection}
    />
  );
};

export default PokemonGrid;
