const BASE_URL = 'https://pokeapi.co/api/v2'; // url da api a ser consumida

//Função para buscar a lista de pokémons
export async function fetchPokemons(limit = 20, offset = 0) {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await response.json();   
    //console.log(data.results);
    return data.results; // Retorna a lista de pokémons
}

// Função para buscar detalhes de um pokémon específico
export async function fetchPokemonDetails(url) {
    const response = await fetch(url);
    return await response.json();
}