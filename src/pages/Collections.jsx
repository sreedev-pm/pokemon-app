import React, { useState, useEffect } from 'react';
import { ReactSortable } from 'react-sortablejs';
import { loadCollection, saveCollection } from '../utils/storage';
import PokemonCard from '../componets/PokemonCard';

const Collections = () => {
  const [collection, setCollection] = useState(() => loadCollection());

  useEffect(() => {
    const handleStorageChange = () => {
      setCollection(loadCollection());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleRemoveFromCollection = (pokemonId) => {
    const newCollection = collection.filter(p => p.id !== pokemonId);
    setCollection(newCollection);
    saveCollection(newCollection);
  };

  useEffect(() => {
    saveCollection(collection);
  }, [collection]);

  if (collection.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Collection is Empty</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Start building your Pokemon collection by discovering and adding Pokemon from the Discovery page!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">My Collection</h2>
        <p className="text-gray-600">
          You have {collection.length} Pokemon in your collection. Drag to reorder!
        </p>
      </div>

      <ReactSortable
        list={collection}
        setList={setCollection}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        animation={150}
      >
        {collection.map((pokemon) => (
          <div key={pokemon.id.toString()}>
            <PokemonCard
              pokemon={pokemon}
              onRemoveFromCollection={() => handleRemoveFromCollection(pokemon.id)}
              showRemoveButton={true}
            />
          </div>
        ))}
      </ReactSortable>
    </div>
  );
};

export default Collections;
