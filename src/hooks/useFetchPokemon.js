import { useEffect, useState } from 'react';
import { getPokemon } from '../helpers/getPokemon';

export const useFetchPokemon = (searchTerm = '', limit = 20) => {
  const [pokemon, setPokemon] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const getPokemonData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const newPokemon = await getPokemon(searchTerm, limit);
      setPokemon(newPokemon);
    } catch (err) {
      setError(err.message);
      setPokemon([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getPokemonData();
  }, [searchTerm, limit]);

  return {
    pokemon,
    isLoading,
    error
  };
};