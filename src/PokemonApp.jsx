import { useState } from "react";
import { PokemonCarousel } from "./components/PokemonCarousel";
import "./App.css";

export const PokemonApp = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const showAllPokemon = () => {
    setSearchTerm('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokédex Explorer</h1>
        <p>Explora el fascinante mundo de los Pokémon con nuestro carrusel interactivo</p>
      </header>

      <PokemonCarousel searchTerm={searchTerm} />
    </div>
  );
};
