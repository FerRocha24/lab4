export const getPokemon = async (searchTerm = '', limit = 20) => {
  try {
    // Obtener lista inicial de Pokémon
    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}`;
    const resp = await fetch(url);
    
    if (!resp.ok) {
      throw new Error('Error al obtener Pokémon');
    }
    
    const data = await resp.json();
    
    // Obtener detalles de cada Pokémon
    const pokemonPromises = data.results.map(async (pokemon) => {
      try {
        const detailResp = await fetch(pokemon.url);
        const detail = await detailResp.json();
        
        // Obtener información adicional de la especie
        const speciesResp = await fetch(detail.species.url);
        const species = await speciesResp.json();
        
        // Buscar descripción en español, si no existe usar inglés
        let description = 'Un Pokémon fascinante con habilidades únicas.';
        if (species.flavor_text_entries) {
          const spanishEntry = species.flavor_text_entries.find(
            entry => entry.language.name === 'es'
          );
          const englishEntry = species.flavor_text_entries.find(
            entry => entry.language.name === 'en'
          );
          
          if (spanishEntry) {
            description = spanishEntry.flavor_text.replace(/\n/g, ' ').replace(/\f/g, ' ');
          } else if (englishEntry) {
            description = englishEntry.flavor_text.replace(/\n/g, ' ').replace(/\f/g, ' ');
          }
        }
        
        return {
          id: detail.id,
          name: detail.name.charAt(0).toUpperCase() + detail.name.slice(1),
          description: description,
          image: detail.sprites.other?.['official-artwork']?.front_default || 
                 detail.sprites.front_default,
          types: detail.types.map(type => ({
            name: type.type.name,
            spanish: translateType(type.type.name)
          })),
          height: detail.height / 10, // Convertir a metros
          weight: detail.weight / 10, // Convertir a kg
          abilities: detail.abilities.map(ability => ({
            name: ability.ability.name,
            spanish: translateAbility(ability.ability.name)
          })),
          stats: detail.stats.reduce((acc, stat) => {
            acc[stat.stat.name] = stat.base_stat;
            return acc;
          }, {}),
          generation: getGeneration(detail.id)
        };
      } catch (err) {
        console.warn(`Error obteniendo detalles de ${pokemon.name}:`, err);
        return null;
      }
    });
    
    const pokemonList = (await Promise.all(pokemonPromises)).filter(Boolean);
    
    // Filtrar por búsqueda si es necesario
    if (searchTerm.trim()) {
      return pokemonList.filter(pokemon => 
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pokemon.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pokemon.types.some(type => 
          type.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          type.spanish.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    
    return pokemonList;
    
  } catch (error) {
    console.error('Error:', error);
    return [];
  }
};

// Función auxiliar para traducir tipos
const translateType = (type) => {
  const typeTranslations = {
    normal: 'Normal',
    fire: 'Fuego',
    water: 'Agua',
    electric: 'Eléctrico',
    grass: 'Planta',
    ice: 'Hielo',
    fighting: 'Lucha',
    poison: 'Veneno',
    ground: 'Tierra',
    flying: 'Volador',
    psychic: 'Psíquico',
    bug: 'Bicho',
    rock: 'Roca',
    ghost: 'Fantasma',
    dragon: 'Dragón',
    dark: 'Siniestro',
    steel: 'Acero',
    fairy: 'Hada'
  };
  return typeTranslations[type] || type;
};

// Función auxiliar para traducir habilidades comunes
const translateAbility = (ability) => {
  const abilityTranslations = {
    overgrow: 'Espesura',
    blaze: 'Mar Llamas',
    torrent: 'Torrente',
    swarm: 'Enjambre',
    keen_eye: 'Vista Lince',
    tangled_feet: 'Tumbos',
    big_pecks: 'Sacapecho',
    guts: 'Agallas',
    hustle: 'Entusiasmo',
    cute_charm: 'Gran Encanto',
    magic_guard: 'Muro Mágico',
    friend_guard: 'Compiescolta'
  };
  return abilityTranslations[ability] || ability.replace(/_/g, ' ');
};

// Función auxiliar para determinar la generación
const getGeneration = (id) => {
  if (id <= 151) return 'Generación I (Kanto)';
  if (id <= 251) return 'Generación II (Johto)';
  if (id <= 386) return 'Generación III (Hoenn)';
  if (id <= 493) return 'Generación IV (Sinnoh)';
  if (id <= 649) return 'Generación V (Unova)';
  if (id <= 721) return 'Generación VI (Kalos)';
  if (id <= 809) return 'Generación VII (Alola)';
  if (id <= 905) return 'Generación VIII (Galar)';
  return 'Generación IX (Paldea)';
};