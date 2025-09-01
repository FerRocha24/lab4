import { useState, useEffect } from 'react';
import { PokemonItem } from './PokemonItem';
import { useFetchPokemon } from '../hooks/useFetchPokemon';

export const PokemonCarousel = ({ searchTerm }) => {
  const { pokemon, isLoading, error } = useFetchPokemon(searchTerm, 20);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === pokemon.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? pokemon.length - 1 : prevIndex - 1
    );
  };

  // Resetear índice cuando cambie la búsqueda
  useEffect(() => {
    setCurrentIndex(0);
  }, [searchTerm]);

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>Cargando Pokémon...</h2>
        <p>Obteniendo datos de la Pokédex...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>❌ Error: {error}</h2>
        <p>No se pudieron cargar los Pokémon</p>
      </div>
    );
  }

  if (pokemon.length === 0) {
    return (
      <div className="no-results">
        <h2>🔍 No se encontraron Pokémon</h2>
        <p>Intenta con otro término de búsqueda</p>
      </div>
    );
  }

  return (
    <div className="carousel-container">
      <div className="carousel-header">
        <h3>
          {searchTerm ? `Resultados para: "${searchTerm}"` : 'Pokédex'} 
          ({pokemon.length} Pokémon encontrados)
        </h3>
      </div>
      
      <div className="carousel">
        <button className="carousel-btn prev" onClick={prevSlide}>
          ‹ Anterior
        </button>
        
        <div className="carousel-content">
          <PokemonItem pokemon={pokemon[currentIndex]} />
        </div>
        
        <button className="carousel-btn next" onClick={nextSlide}>
          Siguiente ›
        </button>
      </div>

      <div className="carousel-info">
        <div className="carousel-counter">
          Pokémon {currentIndex + 1} de {pokemon.length}
        </div>
        
        <div className="carousel-indicators">
          {pokemon.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              title={`Ir a ${pokemon[index]?.name || `Pokémon ${index + 1}`}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};