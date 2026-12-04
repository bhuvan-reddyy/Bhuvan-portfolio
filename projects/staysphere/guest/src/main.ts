import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { stayRequest } from './marketplace';
import { GuestApp } from './guest';

bootstrapApplication(GuestApp, {
  providers: [provideHttpClient(withInterceptors([stayRequest]))],
}).catch(console.error);
