import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { cacheInterceptor } from './cache-interceptor';

describe('cacheInterceptor', () => {
  const url = 'https://pokeapi.co/api/v2/pokemon/25';
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-01-01T10:00:00'));

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(withInterceptors([cacheInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    jasmine.clock().uninstall();
    httpTesting.verify();
  });

  it('should answer a repeated request from the cache', () => {
    let result: unknown;

    http.get(url).subscribe();
    httpTesting.expectOne(url).flush('pikachu');

    http.get(url).subscribe((body) => (result = body));
    httpTesting.expectNone(url);

    expect(result).toBe('pikachu');
  });

  it('should send a new request after one hour', () => {
    let result: unknown;

    http.get(url).subscribe();
    httpTesting.expectOne(url).flush('old');

    jasmine.clock().tick(60 * 60 * 1000 + 1);

    http.get(url).subscribe((body) => (result = body));
    httpTesting.expectOne(url).flush('new');

    expect(result).toBe('new');
  });

  it('should not cache a failed request', () => {
    let result: unknown;

    http.get(url).subscribe({ error: () => undefined });
    httpTesting.expectOne(url).flush('Server error', { status: 500, statusText: 'Server Error' });

    http.get(url).subscribe((body) => (result = body));
    httpTesting.expectOne(url).flush('pikachu');

    expect(result).toBe('pikachu');
  });

  it('should not cache requests to other websites', () => {
    const otherUrl = 'https://example.com/data';
    let result: unknown;

    http.get(otherUrl).subscribe();
    httpTesting.expectOne(otherUrl).flush('first');

    http.get(otherUrl).subscribe((body) => (result = body));
    httpTesting.expectOne(otherUrl).flush('second');

    expect(result).toBe('second');
  });

  it('should not cache requests that are not GET', () => {
    let result: unknown;

    http.post(url, {}).subscribe();
    httpTesting.expectOne(url).flush('first');

    http.post(url, {}).subscribe((body) => (result = body));
    httpTesting.expectOne(url).flush('second');

    expect(result).toBe('second');
  });
});
