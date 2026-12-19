import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

const ONE_HOUR = 60 * 60 * 1000;

interface CacheEntry {
  response: HttpResponse<unknown>;
  expiresAt: number;
}

@Injectable({
  providedIn: 'root',
})
export class HttpCache {
  private readonly entries = new Map<string, CacheEntry>();

  set(url: string, response: HttpResponse<unknown>): void {
    this.entries.set(url, {
      response,
      expiresAt: Date.now() + ONE_HOUR,
    });
  }

  get(url: string): HttpResponse<unknown> | undefined {
    const entry = this.entries.get(url);

    if (!entry || entry.expiresAt < Date.now()) {
      this.entries.delete(url);
      return undefined;
    }

    return entry.response;
  }
}
