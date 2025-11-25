import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "naturalis-d7130", appId: "1:894525327326:web:21d8085a95c3c14223bf4f", storageBucket: "naturalis-d7130.firebasestorage.app", apiKey: "AIzaSyBGVZ_lkhj8gp1Ch0F53v042XdeATJkuak", authDomain: "naturalis-d7130.firebaseapp.com", messagingSenderId: "894525327326"})), provideFirestore(() => getFirestore())
  ]
};
