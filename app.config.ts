import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // ← AGREGAR
import { importProvidersFrom } from '@angular/core'; // ← AGREGAR
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // ← AGREGAR

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(), // ← AGREGAR ESTA LÍNEA
    importProvidersFrom(FormsModule, ReactiveFormsModule) // ← AGREGAR ESTA LÍNEA
  ]
};
