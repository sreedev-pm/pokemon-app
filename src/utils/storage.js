const COLLECTION_KEY = 'pokemon-collection';

export const saveCollection = (collection) => {
  try {
    localStorage.setItem(COLLECTION_KEY, JSON.stringify(collection));
  } catch (error) {
    console.error('Failed to save collection:', error);
  }
};

export const loadCollection = () => {
  try {
    const stored = localStorage.getItem(COLLECTION_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load collection:', error);
    return [];
  }
};

export const addToCollection = (pokemon) => {
  const collection = loadCollection();
  const exists = collection.find(p => p.id === pokemon.id);
  
  if (!exists) {
    const newCollection = [...collection, pokemon];
    saveCollection(newCollection);
    return newCollection;
  }
  
  return collection;
};

export const removeFromCollection = (pokemonId) => {
  const collection = loadCollection();
  const newCollection = collection.filter(p => p.id !== pokemonId);
  saveCollection(newCollection);
  return newCollection;
};

export const reorderCollection = (startIndex, endIndex) => {
  const collection = loadCollection();
  const result = Array.from(collection);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  
  saveCollection(result);
  return result;
};