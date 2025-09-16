// src/app/core/layout/sidebar/sidebar.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatronesService } from '../../services/patrones';
import { ProductoService } from '../../services/producto';
import { VentaService } from '../../services/venta';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit {
  currentRoute: string = 'dashboard';
  isConnected: boolean = true;
  backendStatus: string = 'localhost:8080';
  angularVersion: string = '17';

  ventasHoy: number = 12;
  productosStockBajo: number = 5;

  constructor(
    private patronesService: PatronesService,
    private productoService: ProductoService,
    private ventaService: VentaService
  ) {}

  ngOnInit(): void {
    this.checkBackendConnection();
    this.cargarEstadisticas();
  }

  navigateTo(route: string, event: Event): void {
    event.preventDefault();
    this.currentRoute = route;
    console.log(`Navegando a: ${route}`);
  }

  // Demostraciones de patrones con servicios reales
  demostrarFactoryPattern(event: Event): void {
    event.preventDefault();
    this.patronesService.demostrarFactoryPattern().subscribe({
      next: (response) => {
        console.log('🏭 Factory Pattern - Respuesta:', response);
        this.showNotification('Factory Pattern', 'Demostración ejecutada correctamente');
      },
      error: (error) => {
        console.error('❌ Error Factory Pattern:', error);
        this.showNotification('Error', 'No se pudo conectar con el backend');
      }
    });
  }

  demostrarObserverPattern(event: Event): void {
    event.preventDefault();
    this.productoService.demostrarObserverPattern().subscribe({
      next: (response) => {
        console.log('👁️ Observer Pattern - Respuesta:', response);
        this.showNotification('Observer Pattern', 'Observadores notificados correctamente');
      },
      error: (error) => {
        console.error('❌ Error Observer Pattern:', error);
        this.showNotification('Error', 'No se pudo conectar con el backend');
      }
    });
  }

  demostrarFacadePattern(event: Event): void {
    event.preventDefault();
    this.ventaService.demostrarFacadePattern().subscribe({
      next: (response) => {
        console.log('🏢 Facade Pattern - Respuesta:', response);
        this.showNotification('Facade Pattern', 'Venta procesada usando Facade');
      },
      error: (error) => {
        console.error('❌ Error Facade Pattern:', error);
        this.showNotification('Error', 'No se pudo conectar con el backend');
      }
    });
  }

  demostrarTodosLosPatrones(event: Event): void {
    event.preventDefault();
    this.patronesService.demostrarTodosLosPatrones().subscribe({
      next: (response) => {
        console.log('🚀 Todos los Patrones - Respuesta:', response);
        this.showNotification('Demo Completa', 'Todos los patrones ejecutados exitosamente');
      },
      error: (error) => {
        console.error('❌ Error Demo Completa:', error);
        this.showNotification('Error', 'No se pudo conectar con el backend');
      }
    });
  }

  private checkBackendConnection(): void {
    // Verificar conexión intentando cargar productos
    this.productoService.obtenerProductos().subscribe({
      next: (productos) => {
        this.isConnected = true;
        this.backendStatus = 'Conectado - ' + productos.length + ' productos';
        console.log('✅ Backend conectado');
      },
      error: (error) => {
        this.isConnected = false;
        this.backendStatus = 'Desconectado';
        console.log('❌ Backend desconectado:', error);
      }
    });
  }

  private cargarEstadisticas(): void {
    // Cargar productos con stock bajo
    this.productoService.obtenerProductosConStockBajo().subscribe({
      next: (productos) => {
        this.productosStockBajo = productos.length;
      },
      error: (error) => {
        console.log('Error cargando estadísticas:', error);
      }
    });
  }

  private showNotification(title: string, message: string): void {
    // Simple console notification por ahora
    console.log(`${title}: ${message}`);

    // TODO: Implementar sistema de toast notifications
    // Por ahora mostrar alert simple
    alert(`${title}\n${message}`);
  }
}
