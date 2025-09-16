// src/app/core/services/venta.service.ts
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { ApiService } from './api';
import { VentaRequest, VentaResponse } from '../models/venta.model';
import { ItemCarrito, Carrito } from '../models/carrito.model';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  // Carrito de compras local
  private carritoSubject = new BehaviorSubject<Carrito>({
    items: [],
    subtotal: 0,
    iva: 0,
    total: 0,
    cantidadItems: 0
  });

  public carrito$ = this.carritoSubject.asObservable();

  constructor(private apiService: ApiService) {}

  // Procesar venta usando Facade Pattern del backend
  procesarVenta(ventaRequest: VentaRequest): Observable<VentaResponse> {
    console.log('🏢 Procesando venta con Facade Pattern:', ventaRequest);
    return this.apiService.post<VentaResponse>('/ventas/procesar', ventaRequest);
  }

  // Procesar venta desde el carrito
  procesarVentaDesdeCarrito(idUsuario: number, metodoPago: string): Observable<VentaResponse> {
    const carrito = this.carritoSubject.value;

    const ventaRequest: VentaRequest = {
      idUsuario: idUsuario,
      items: carrito.items.map(item => ({
        idProducto: item.producto.idProducto!,
        cantidad: item.cantidad
      })),
      datosPago: {
        metodoPago: metodoPago
      }
    };

    console.log('🛒 Procesando venta desde carrito:', ventaRequest);
    return this.procesarVenta(ventaRequest);
  }

  // Demostrar Facade Pattern
  demostrarFacadePattern(): Observable<any> {
    console.log('🏢 Demostrando Facade Pattern...');
    return this.apiService.get('/ventas/demo-facade');
  }

  // Gestión del carrito
  agregarAlCarrito(producto: Producto, cantidad: number = 1): void {
    const carritoActual = this.carritoSubject.value;
    const itemExistente = carritoActual.items.find(item => item.producto.idProducto === producto.idProducto);

    if (itemExistente) {
      itemExistente.cantidad += cantidad;
      itemExistente.subtotal = itemExistente.cantidad * itemExistente.producto.precioUnitario;
    } else {
      const nuevoItem: ItemCarrito = {
        producto: producto,
        cantidad: cantidad,
        subtotal: cantidad * producto.precioUnitario
      };
      carritoActual.items.push(nuevoItem);
    }

    this.actualizarTotalesCarrito();
    console.log('🛒 Producto agregado al carrito:', producto.descripcion);
  }

  eliminarDelCarrito(idProducto: number): void {
    const carritoActual = this.carritoSubject.value;
    carritoActual.items = carritoActual.items.filter(item => item.producto.idProducto !== idProducto);
    this.actualizarTotalesCarrito();
  }

  limpiarCarrito(): void {
    this.carritoSubject.next({
      items: [],
      subtotal: 0,
      iva: 0,
      total: 0,
      cantidadItems: 0
    });
    console.log('🧹 Carrito limpiado');
  }

  private actualizarTotalesCarrito(): void {
    const carritoActual = this.carritoSubject.value;

    const subtotal = carritoActual.items.reduce((total, item) => total + item.subtotal, 0);
    const iva = subtotal * 0.19;
    const total = subtotal + iva;
    const cantidadItems = carritoActual.items.reduce((total, item) => total + item.cantidad, 0);

    this.carritoSubject.next({
      ...carritoActual,
      subtotal: Math.round(subtotal * 100) / 100,
      iva: Math.round(iva * 100) / 100,
      total: Math.round(total * 100) / 100,
      cantidadItems
    });
  }

  obtenerCarritoActual(): Carrito {
    return this.carritoSubject.value;
  }
}
