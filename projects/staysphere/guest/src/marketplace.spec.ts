import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Marketplace, stayLength, stayRequest } from './marketplace';

describe('guest marketplace', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [provideHttpClient(withInterceptors([stayRequest])), provideHttpClientTesting()],
  }));
  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('preserves exclusive dates and ignores incomplete ranges', () => {
    expect(stayLength('2026-12-30', '2027-01-02')).toBe(3);
    expect(stayLength('', '2027-01-02')).toBe(0);
  });

  it('sends the demo header and stable key when holding a property', () => {
    TestBed.inject(Marketplace).hold(2, {
      city: '', category: '', amenity: '', sort: 'capacity', guests: 2, maxPrice: 250,
      checkIn: '2026-12-30', checkOut: '2027-01-02',
    }, 'same-hold-key').subscribe();
    const request = TestBed.inject(HttpTestingController).expectOne('/api/reservations/hold');
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('X-StaySphere-Demo')).toBe('1');
    expect(request.request.body.requestKey).toBe('same-hold-key');
    request.flush({});
  });
});
