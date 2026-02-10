import Error from "./error";
import Pokemon from "./pokemon";
import type { PokemonListResponse } from "../../types/pokemon";

const Home = async () => {
  const response = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=50&offset=0",
  );
  const pokemonListJson = (await response.json()) as any;

  if (!pokemonListJson?.results) {
    return <Error msg="Error al obtener la lista de pokemons" />;
  }

  const pokemonDetails = await Promise.all(
    pokemonListJson.results.map(
      async (pokemon: PokemonListResponse["results"][number]) => {
        const res = await fetch(pokemon.url);
        return res.json();
      },
    ),
  );

  return (
    <div className="min-h-screen p-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap gap-4">
          {pokemonDetails.map((pokemon, index) => (
            <Pokemon key={`pokemon-${pokemon.name}-${index}`} {...pokemon} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
