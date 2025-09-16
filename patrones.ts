// src/app/core/services/patrones.service.ts
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api';

@Injectable({
  providedIn: 'root'
})
export class PatronesService {

  constructor(private apiService: ApiService) {}

  // Demostrar Factory Method Pattern
  demostrarFactoryPattern(): Observable<any> {
    console.log('🏭 Ejecutando demostración Factory Pattern...');
    return this.apiService.get('/patrones/factory');
  }

  // Demostrar Observer Pattern
  demostrarObserverPattern(): Observable<any> {
    console.log('👁️ Ejecutando demostración Observer Pattern...');
    return this.apiService.get('/patrones/observer');
  }

  // Demostrar Facade Pattern
  demostrarFacadePattern(): Observable<any> {
    console.log('🏢 Ejecutando demostración Facade Pattern...');
    return this.apiService.get('/patrones/facade');
  }

  // Demostrar todos los patrones
  demostrarTodosLosPatrones(): Observable<any> {
    console.log('🚀 Ejecutando demostración completa de patrones...');
    return this.apiService.get('/patrones/demo-completa');
  }

  // Procesar venta usando todos los patrones
  ventaCompletaConPatrones(ventaData: any): Observable<any> {
    console.log('🎯 Procesando venta con todos los patrones:', ventaData);
    return this.apiService.post('/patrones/venta-completa', ventaData);
  }
}
