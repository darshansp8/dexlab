import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PokemonApi } from './pokemon-api';
import { PokemonSummary } from './pokemon.model';

describe('PokemonApi', () => {
  const listUrl = 'https://pokeapi.co/api/v2/pokemon?limit=2000';
  let api: PokemonApi;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    api = TestBed.inject(PokemonApi);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should return each Pokémon with an id, name and image', () => {
    let result: PokemonSummary[] | undefined;

    // 1. Subscribe, which sends the request
    api.getPokemonList().subscribe((list) => (result = list));

    // 2. Send the fake reply
    httpTesting.expectOne(listUrl).flush({
      count: 1,
      results: [{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }],
    });

    // 3. Check the result
    expect(result).toEqual([
      {
        id: 25,
        name: 'pikachu',
        imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      },
    ]);
  });

  it('should leave out alternate forms', () => {
    let result: PokemonSummary[] | undefined;

    // 1. Subscribe, which sends the request
    api.getPokemonList().subscribe((list) => (result = list));

    // 2. Reply with one normal Pokémon and one alternate form
    httpTesting.expectOne(listUrl).flush({
      count: 2,
      results: [
        { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
        { name: 'deoxys-attack', url: 'https://pokeapi.co/api/v2/pokemon/10001/' },
      ],
    });

    // 3. Only Pikachu should be left
    expect(result?.map((pokemon) => pokemon.name)).toEqual(['pikachu']);
  });

  it('should retry twice and then return the error', () => {
    let error: HttpErrorResponse | undefined;

    api.getPokemonList().subscribe({
      error: (err: HttpErrorResponse) => (error = err),
    });

    for (let attempt = 1; attempt <= 3; attempt++) {
      httpTesting
        .expectOne(listUrl)
        .flush('Server error', { status: 500, statusText: 'Server Error' });
    }
    expect(error?.status).toBe(500);
  });
});
