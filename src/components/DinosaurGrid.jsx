import { useState } from 'react';
import { DinosaurItem } from './PokemonItem';
import { useFetchDinosaurs } from '../hooks/useFetchPokemon';

export const DinosaurGrid = ({ searchTerm }) => {
  const { dinosaurs, isLoading, error } = useFetchDinosaurs(searchTerm);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === dinosaurs.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? dinosaurs.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <h2>Cargando dinosaurios...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>❌ Error: {error}</h2>
      </div>
    );
  }

  if (dinosaurs.length === 0) {
    return (
      <div className="no-results">
        <h2>🦕 No se encontraron dinosaurios</h2>
        <p>Intenta con otro término de búsqueda</p>
      </div>
    );
  }

  return (
    <div className="carousel-container">
      <div className="carousel-header">
        <h3>🦕 {searchTerm ? `Resultados para: ${searchTerm}` : 'Todos los dinosaurios'} ({dinosaurs.length})</h3>
      </div>
      
      <div className="carousel">
        {dinosaurs.length > 1 && (
          <button className="carousel-btn prev" onClick={prevSlide}>
            ‹
          </button>
        )}
        
        <div className="carousel-content">
          <DinosaurItem dinosaur={dinosaurs[currentIndex]} />
        </div>
        
        {dinosaurs.length > 1 && (
          <button className="carousel-btn next" onClick={nextSlide}>
            ›
          </button>
        )}
      </div>

      {dinosaurs.length > 1 && (
        <>
          <div className="carousel-indicators">
            {dinosaurs.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
          
          <div className="carousel-counter">
            {currentIndex + 1} de {dinosaurs.length}
          </div>
        </>
      )}
    </div>
  );
};