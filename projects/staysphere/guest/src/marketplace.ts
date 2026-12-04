import { HttpClient, HttpInterceptorFn, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Listing {
  id: number;
  name: string;
  city: string;
  category: string;
  amenities: string;
  capacity: number;
  nightlyCents: number;
}

export interface SearchResult { items: Listing[]; total: number; page: number; pageSize: number; }
export interface Booking {
  id: string;
  propertyId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalCents: number;
  status: 'Held' | 'Confirmed' | 'Cancelled' | 'Expired';
  holdExpiresUnix: number;
}
export interface Search {
  city: string; category: string; amenity: string; guests: number; maxPrice: number;
  checkIn: string; checkOut: string; sort: string;
}

export const stayRequest: HttpInterceptorFn = (request, next) =>
  next(request.url.startsWith('/api/') && request.method !== 'GET'
    ? request.clone({ setHeaders: { 'X-StaySphere-Demo': '1' } })
    : request);

export function stayLength(checkIn: string, checkOut: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) return 0;
  return (Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000;
}

@Injectable({ providedIn: 'root' })
export class Marketplace {
  private readonly http = inject(HttpClient);

  search(query: Search, page: number) {
    const fields = { ...query, page, maxNightlyCents: Math.round(query.maxPrice * 100) };
    let params = new HttpParams();
    for (const [key, value] of Object.entries(fields)) {
      if (key !== 'maxPrice' && value !== '') params = params.set(key, String(value));
    }
    return this.http.get<SearchResult>('/api/properties', { params });
  }
  session() { return this.http.post('/api/session', {}); }
  bookings() { return this.http.get<Booking[]>('/api/reservations/'); }
  hold(propertyId: number, stay: Search, requestKey: string) {
    return this.http.post<Booking>('/api/reservations/hold', {
      propertyId, requestKey, checkIn: stay.checkIn, checkOut: stay.checkOut, guests: stay.guests,
    });
  }
  transition(id: string, action: 'confirm' | 'cancel') {
    return this.http.post<Booking>(`/api/reservations/${id}/${action}`, {});
  }
}
