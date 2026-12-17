# DexLab

[![CI](https://github.com/darshansp8/dexlab/actions/workflows/ci.yml/badge.svg)](https://github.com/darshansp8/dexlab/actions/workflows/ci.yml)

A fast, accessible Pokémon explorer built with Angular and the [PokéAPI](https://pokeapi.co/).

**[Live demo](https://dexlab-opal.vercel.app)**

> **Status:** in active development. Progress is tracked in [GitHub Issues](https://github.com/darshansp8/dexlab/issues).

## Planned features

- Browse Pokémon in a responsive, paginated grid
- Search by name and filter by type
- View stats, types and abilities
- Save favourites in the browser

## Tech stack

- Angular 20 (standalone components, signals, zoneless)
- TypeScript in strict mode
- SCSS with Bootstrap 5
- Karma and Jasmine for unit tests
- ESLint and Prettier
- GitHub Actions for CI, Vercel for deployment

## Getting started

You need Node.js 22.15.0 (see `.nvmrc`) and Google Chrome, which runs the unit tests.

```bash
git clone https://github.com/darshansp8/dexlab.git
cd dexlab
npm ci
npm start
```

Then open http://localhost:4200.

## Scripts

| Command                | What it does                             |
| ---------------------- | ---------------------------------------- |
| `npm start`            | Runs the app locally                     |
| `npm run build`        | Creates a production build               |
| `npm test`             | Runs the unit tests in headless Chrome   |
| `npm run lint`         | Checks the code with ESLint              |
| `npm run format`       | Formats all files with Prettier          |
| `npm run format:check` | Checks formatting without changing files |

## Design credit

The design is inspired by [Pokedex App, a case study by Simone Cavallini](https://www.behance.net/gallery/158115601/Pokedex-App-Case-Study).

## Disclaimer

DexLab is an unofficial, non-commercial fan project. It is not affiliated with, endorsed by or sponsored by Nintendo, Game Freak, Creatures or The Pokémon Company. Pokémon and Pokémon character names are trademarks of their respective owners.
