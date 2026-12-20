export interface NamedResource {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  results: NamedResource[];
}

export interface PokemonSummary {
  id: number;
  name: string;
  imageUrl: string;
}
