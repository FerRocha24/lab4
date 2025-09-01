export const PokemonItem = ({ pokemon }) => {
    // Función para obtener color del tipo
    const getTypeColor = (typeName) => {
      const colors = {
        normal: '#A8A878',
        fire: '#F08030',
        water: '#6890F0',
        electric: '#F8D030',
        grass: '#78C850',
        ice: '#98D8D8',
        fighting: '#C03028',
        poison: '#A040A0',
        ground: '#E0C068',
        flying: '#A890F0',
        psychic: '#F85888',
        bug: '#A8B820',
        rock: '#B8A038',
        ghost: '#705898',
        dragon: '#7038F8',
        dark: '#705848',
        steel: '#B8B8D0',
        fairy: '#EE99AC'
      };
      return colors[typeName] || '#68A090';
    };
  
    return (
      <div className="pokemon-card">
        <div className="pokemon-image-container">
          {pokemon.image && (
            <img 
              src={pokemon.image} 
              alt={pokemon.name}
              className="pokemon-image"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}
          <div className="pokemon-id">#{pokemon.id.toString().padStart(3, '0')}</div>
        </div>
        
        <div className="pokemon-info">
          <h3 className="pokemon-name">{pokemon.name}</h3>
          
          <div className="pokemon-types">
            {pokemon.types.map((type, index) => (
              <span 
                key={index}
                className="type-badge"
                style={{ backgroundColor: getTypeColor(type.name) }}
              >
                {type.spanish}
              </span>
            ))}
          </div>
          
          {pokemon.description && (
            <p className="pokemon-description">{pokemon.description}</p>
          )}
          
          <div className="pokemon-details">
            <div className="detail-item">
              <strong>Altura:</strong> {pokemon.height} m
            </div>
            <div className="detail-item">
              <strong>Peso:</strong> {pokemon.weight} kg
            </div>
            <div className="detail-item">
              <strong>Generación:</strong> {pokemon.generation}
            </div>
          </div>
  
          {pokemon.abilities && pokemon.abilities.length > 0 && (
            <div className="pokemon-abilities">
              <strong>Habilidades:</strong>
              <div className="abilities-list">
                {pokemon.abilities.slice(0, 2).map((ability, index) => (
                  <span key={index} className="ability-badge">
                    {ability.spanish}
                  </span>
                ))}
              </div>
            </div>
          )}
  
          {pokemon.stats && (
            <div className="pokemon-stats">
              <div className="stat-item">
                <span>HP: {pokemon.stats.hp || 0}</span>
              </div>
              <div className="stat-item">
                <span>ATK: {pokemon.stats.attack || 0}</span>
              </div>
              <div className="stat-item">
                <span>DEF: {pokemon.stats.defense || 0}</span>
              </div>
              <div className="stat-item">
                <span>SPD: {pokemon.stats.speed || 0}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };