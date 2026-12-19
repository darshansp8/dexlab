import { Component, inject, OnInit } from '@angular/core';
import { PokemonApi } from '../../core/api/pokemon-api';

@Component({
  selector: 'app-pokemon-list',
  imports: [],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
})
export class PokemonList implements OnInit {
  private pokemonApi = inject(PokemonApi);

  ngOnInit() {
    this.pokemonApi
      .getPokemonList()
      .subscribe((pokemonList) => console.log('Pokemon List:', pokemonList));
  }
}
