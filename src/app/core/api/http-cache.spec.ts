import { HttpResponse } from '@angular/common/http';

import { HttpCache } from './http-cache';

describe('HttpCache', () => {
  const url = 'https://pokeapi.co/api/v2/pokemon/25';
  const response = new HttpResponse({ body: 'pikachu' });
  let cache: HttpCache;

  beforeEach(() => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-01-01T10:00:00'));
    cache = new HttpCache();
  });

  afterEach(() => {
    jasmine.clock().uninstall();
  });

  it('should return a saved response', () => {
    cache.set(url, response);

    expect(cache.get(url)).toBe(response);
  });

  it('should return undefined for a URL that was never saved', () => {
    expect(cache.get(url)).toBeUndefined();
  });

  it('should return undefined after one hour', () => {
    // TODO: save, move the clock forward, then check
    cache.set(url, response);
    jasmine.clock().tick(60 * 60 * 1000 + 1); // Move clock forward by one hour and one millisecond

    expect(cache.get(url)).toBeUndefined();
  });
});
