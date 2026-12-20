# ADR 002: Load the full list once and cache API responses

**Status:** Accepted
**Date:** 20 December 2026

## Context

The list page needs an ID, a name and an image for every Pokémon. PokeAPI's list endpoint returns only names and URLs, and the ID is part of each URL. Details come from a separate endpoint and can be large: Charizard's response is about 424 kB uncompressed.

## Decision

- Load the full list in one request. `PokemonApi` turns it into typed objects with an ID, name and image URL, and leaves out alternate forms (IDs of 10000 and above).
- Request a Pokémon's details only when its details page is opened.
- Keep successful PokeAPI GET responses in memory for one hour, using an HTTP interceptor.

## Options considered

- **Full list in one request (chosen):** each entry is only a name and a URL, so all 1,351 entries are about 12 kB compressed. Search can then cover every Pokémon without more requests.
- **One page at a time:** a smaller first response, but more requests, and search would only cover the pages already loaded.
- **A details request for each card:** gives more data, but a card only shows an image and a name, so most of it would be wasted.
- **Caching inside `PokemonApi`:** works, but mixes caching with fetching data. The interceptor keeps caching in one place, and new PokeAPI requests use it automatically.

## Consequences

- Opening the list, then leaving and returning twice, makes 1 API request from the app instead of 3.
- The cache has no size limit, and an expired response is only removed when the same URL is requested again. Memory use therefore grows as more details pages are opened, until the page is refreshed.
- Refreshing the page empties the cache.
- Data can be up to one hour old. That is fine here, because Pokémon data rarely changes.
- The list does not include types, so filtering by type (PKD-006) will need extra requests.
