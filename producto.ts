// src/app/core/services/producto.service.ts
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { ApiService } from './api';
import { Producto, ProductoRequest } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productosSubject = new BehaviorSubject<Producto[]>([]);
  public productos$ = this.productosSubject.asObservable();

  constructor(private apiService: ApiService) {}

  // Obtener todos los productos
  obtenerProductos(): Observable<Producto[]> {
    return this.apiService.get<Producto[]>('/productos');
  }

  // Crear producto usando Factory Pattern del backend
  crearProducto(producto: ProductoRequest): Observable<Producto> {
    console.log('🏭 Creando producto con Factory Pattern:', producto);
    return this.apiService.post<Producto>('/productos', producto);
  }

  // Actualizar stock (usa Observer Pattern en el backend)
  actualizarStock(id: number, nuevaCantidad: number): Observable<Producto> {
    console.log('📦 Actualizando stock (Observer Pattern se ejecutará):', id, nuevaCantidad);
    return this.apiService.put<Producto>(`/productos/${id}/stock`, { nuevaCantidad });
  }

  // Buscar productos por categoría
  buscarPorCategoria(categoria: string): Observable<Producto[]> {
    return this.apiService.get<Producto[]>(`/productos/categoria/${categoria}`);
  }

  // Obtener productos con stock bajo
  obtenerProductosConStockBajo(cantidad: number = 10): Observable<Producto[]> {
    return this.apiService.get<Producto[]>(`/productos/stock-bajo?cantidad=${cantidad}`);
  }

  // Demostrar Factory Pattern
  demostrarFactoryPattern(): Observable<any> {
    console.log('🏭 Demostrando Factory Pattern...');
    return this.apiService.get('/productos/demo-factory');
  }

  // Demostrar Observer Pattern
  demostrarObserverPattern(): Observable<any> {
    console.log('👁️ Demostrando Observer Pattern...');
    return this.apiService.get('/productos/demo-observer');
  }

  // Cargar productos en el subject
  cargarProductos(): void {
    this.obtenerProductos().subscribe({
      next: (productos) => {
        this.productosSubject.next(productos);
        console.log('✅ Productos cargados:', productos.length);
      },
      error: (error) => {
        console.error('❌ Error cargando productos:', error);
      }
    });
  }
}
