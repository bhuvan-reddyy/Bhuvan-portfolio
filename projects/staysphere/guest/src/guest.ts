import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { Booking, Marketplace, Search, SearchResult, stayLength } from './marketplace';

const day = 86_400_000;
const utcDate = (offset: number) => new Date(Date.now() + day * offset).toISOString().slice(0, 10);

@Component({
  selector: 'stay-root',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './guest.html',
})
export class GuestApp implements OnInit {
  private readonly marketplace = inject(Marketplace);
  private readonly requestKeys = new Map<string,string>();
  private activeSearch: Search | undefined;
  readonly today = utcDate(0);
  readonly form = inject(FormBuilder).nonNullable.group({
    city: '', category: '', amenity: '', guests: [2, [Validators.required, Validators.min(1), Validators.max(20)]],
    maxPrice: [400, [Validators.required, Validators.min(1), Validators.max(10000)]],
    checkIn: [utcDate(1), Validators.required], checkOut: [utcDate(3), Validators.required], sort: 'price',
  });
  readonly results = signal<SearchResult | undefined>(undefined);
  readonly bookings = signal<Booking[]>([]);
  readonly busy = signal(false);
  readonly status = signal('');
  readonly error = signal('');

  async ngOnInit() {
    await this.operation(async () => {
      await firstValueFrom(this.marketplace.session());
      await this.refreshBookings();
      await this.searchPage(this.form.getRawValue(), 1);
    });
  }

  search() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Complete the search form with valid filters.');
      return;
    }
    const search = this.form.getRawValue();
    const nights = stayLength(search.checkIn, search.checkOut);
    if (search.checkIn < this.today || nights < 1 || nights > 30) {
      this.error.set('Choose valid dates for a stay of 1–30 nights.');
      return;
    }
    return this.operation(() => this.searchPage(search, 1));
  }

  page(page: number) {
    const search = this.activeSearch;
    if (search) return this.operation(() => this.searchPage(search, page));
    return undefined;
  }

  hold(id: number) {
    const search = this.activeSearch;
    if (!search) return;
    const signature = [id, search.checkIn, search.checkOut, search.guests].join(':');
    return this.operation(async () => {
      let key = this.requestKeys.get(signature);
      if (!key) {
        key = crypto.randomUUID();
        this.requestKeys.set(signature, key);
      }
      const reservation = await firstValueFrom(this.marketplace.hold(id, search, key));
      this.requestKeys.delete(signature);
      await this.refreshBookings();
      await this.searchPage(search, this.results()?.page ?? 1);
      this.status.set(`${reservation.status}. Confirm the mock booking within five minutes.`);
    });
  }

  transition(id: string, action: 'confirm' | 'cancel') {
    return this.operation(async () => {
      const reservation = await firstValueFrom(this.marketplace.transition(id, action));
      await this.refreshBookings();
      if (this.activeSearch) await this.searchPage(this.activeSearch, this.results()?.page ?? 1);
      this.status.set(`Reservation ${reservation.status.toLowerCase()}.`);
    });
  }

  refresh() { return this.operation(() => this.refreshBookings()); }

  private async operation(work: () => Promise<void>) {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.status.set('');
    try { await work(); }
    catch (failure) {
      this.error.set(failure instanceof HttpErrorResponse
        ? failure.error?.detail || (failure.status === 0 ? 'Start the local StaySphere API and try again.' : 'The request failed. Refresh the list and try again.')
        : 'The demo could not process this request.');
    }
    finally { this.busy.set(false); }
  }

  private async searchPage(search: Search, page: number) {
    this.results.set(await firstValueFrom(this.marketplace.search(search, page)));
    this.activeSearch = search;
  }

  private async refreshBookings() {
    this.bookings.set(await firstValueFrom(this.marketplace.bookings()));
  }
}
