import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { NamedResource, PokemonListResponse, PokemonSummary } from './pokemon.model';
import { map, Observable, retry } from 'rxjs';

const FIRST_ALTERNATE_FORM_ID = 10000;

@Injectable({
  providedIn: 'root',
})
export class PokemonApi {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  private http = inject(HttpClient);

  getPokemonList(): Observable<PokemonSummary[]> {
    return this.http.get<PokemonListResponse>(`${this.baseUrl}/pokemon?limit=2000`).pipe(
      retry(2),
      map((response) =>
        response.results
          .map((item) => this.toSummary(item))
          .filter((pokemon) => pokemon.id < FIRST_ALTERNATE_FORM_ID),
      ),
    );
  }

  private toSummary(pokemon: NamedResource): PokemonSummary {
    const id = this.extractIdFromUrl(pokemon.url);
    const imageUrl = this.getImageUrl(id);
    return {
      id,
      name: pokemon.name,
      imageUrl,
    };
  }

  private extractIdFromUrl(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 2], 10);
  }

  private getImageUrl(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
}
