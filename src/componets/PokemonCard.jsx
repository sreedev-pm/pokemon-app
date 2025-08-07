import React from 'react';
import { Plus, Heart } from 'lucide-react';

const typeColors = {
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-500',
  psychic: 'bg-purple-500',
  ice: 'bg-cyan-400',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-500',
  fighting: 'bg-red-700',
  poison: 'bg-purple-700',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-400',
  bug: 'bg-green-600',
  rock: 'bg-yellow-800',
  ghost: 'bg-purple-900',
  steel: 'bg-gray-500',
  normal: 'bg-gray-400',
};

const PokemonCard = ({
  pokemon,
  onAddToCollection,
  onRemoveFromCollection,
  isInCollection = false,
  showRemoveButton = false,
  isDragging = false,
}) => {
  const imageUrl = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;
  
  const getStatValue = (statName) => {
    return pokemon.stats.find(stat => stat.stat.name === statName)?.base_stat || 0;
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${isDragging ? 'rotate-3 scale-105 shadow-2xl' : ''}`}>
      <div className="relative p-6">
        {/* Action Button */}
        {!showRemoveButton && onAddToCollection && (
          <button
            onClick={onAddToCollection}
            disabled={isInCollection}
            className={`absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              isInCollection 
                ? 'bg-green-500 text-white cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600 text-white hover:scale-110'
            }`}
          >
            {isInCollection ? <Heart size={16} fill="white" /> : <Plus size={16} />}
          </button>
        )}

        {showRemoveButton && onRemoveFromCollection && (
          <button
            onClick={onRemoveFromCollection}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <Plus size={16} className="rotate-45" />
          </button>
        )}

        {/* Pokemon Image */}
        <div className="text-center mb-4">
          <img
            src={imageUrl}
            alt={pokemon.name}
            className="w-24 h-24 mx-auto object-contain"
            loading="lazy"
          />
        </div>

        {/* Pokemon Info */}
        <div className="text-center mb-4">
          <h3 className="text-lg font-bold text-gray-800 capitalize mb-2">
            {pokemon.name}
          </h3>
          <p className="text-sm text-gray-500 mb-2">#{pokemon.id.toString().padStart(3, '0')}</p>
          
          {/* Types */}
          <div className="flex justify-center gap-2 mb-3">
            {pokemon.types.map((type, index) => (
              <span
                key={index}
                className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${
                  typeColors[type.type.name] || 'bg-gray-400'
                }`}
              >
                {type.type.name}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">HP</span>
            <span className="text-sm font-semibold text-gray-800">{getStatValue('hp')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Attack</span>
            <span className="text-sm font-semibold text-gray-800">{getStatValue('attack')}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Defense</span>
            <span className="text-sm font-semibold text-gray-800">{getStatValue('defense')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;