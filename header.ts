// src/app/core/layout/header/header.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

// Importar modelos (cuando los creemos)
import { Usuario } from '../../models/usuario.model';
import { ItemCarrito } from '../../models/carrito.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  // Propiedades del componente
  terminoBusqueda: string = '';
  usuarioActual: Usuario | null = null;
  cantidadItemsCarrito: number = 0;
  notificacionesPendientes: number = 3;
  productosStockBajo: number = 2;
  isConnected: boolean = true;
  mostrarCarrito: boolean = false;

  // Datos del carrito
  itemsCarrito: ItemCarrito[] = [];
  totalCarrito: any = {
    subtotal: 0,
    iva: 0,
    total: 0
  };

  private subscriptions: Subscription = new Subscription();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.cargarUsuarioActual();
    this.simularDatosCarrito(); // Temporal para testing
    this.verificarConexion();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  // ==========================================
  // MÉTODOS DE INICIALIZACIÓN
  // ==========================================

  private cargarUsuarioActual(): void {
    // TODO: Implementar con servicio real
    this.usuarioActual = {
      idUsuario: 1,
      nombre: 'Administrador',
      correo: 'admin@sistemaventas.com',
      telefono: '3187425471',
      rol: {
        idRol: 1,
        nombreRol: 'Administrador'
      }
    };
  }

  private simularDatosCarrito(): void {
    // Datos temporales para testing
    this.cantidadItemsCarrito = 2;
    this.totalCarrito = {
      subtotal: 12500,
      iva: 2375,
      total: 14875
    };

    // Simular items del carrito
    this.itemsCarrito = [
      {
        producto: {
          idProducto: 1,
          descripcion: 'Arroz Diana 1Kg',
          categoria: 'Granos',
          precioUnitario: 2500,
          cantidadDisponible: 100
        },
        cantidad: 2,
        subtotal: 5000
      },
      {
        producto: {
          idProducto: 3,
          descripcion: 'Azúcar Manuelita 1Kg',
          categoria: 'Endulzantes',
          precioUnitario: 1500,
          cantidadDisponible: 80
        },
        cantidad: 5,
        subtotal: 7500
      }
    ];
  }

  private verificarConexion(): void {
    // TODO: Implementar verificación real con el backend
    this.isConnected = true;
  }

  // ==========================================
  // MÉTODOS DE NAVEGACIÓN Y BÚSQUEDA
  // ==========================================

  buscarProducto(): void {
    if (this.terminoBusqueda.trim()) {
      console.log('🔍 Buscando:', this.terminoBusqueda);
      // TODO: Navegar a productos con filtro
      // this.router.navigate(['/productos'], {
      //   queryParams: { busqueda: this.terminoBusqueda }
      // });
      this.terminoBusqueda = '';
    }
  }

  irAProductos(): void {
    this.toggleCarrito();
    // TODO: Implementar navegación
    // this.router.navigate(['/productos']);
    console.log('📦 Navegando a productos...');
  }

  irAProcesarVenta(): void {
    this.toggleCarrito();
    // TODO: Implementar navegación al POS
    // this.router.navigate(['/pos']);
    console.log('💳 Navegando a procesar venta...');
  }

  // ==========================================
  // MÉTODOS DE CARRITO
  // ==========================================

  toggleCarrito(): void {
    this.mostrarCarrito = !this.mostrarCarrito;
    console.log('🛒 Carrito:', this.mostrarCarrito ? 'Abierto' : 'Cerrado');
  }

  cerrarCarrito(event: Event): void {
    if ((event.target as HTMLElement).classList.contains('carrito-overlay')) {
      this.mostrarCarrito = false;
    }
  }

  eliminarDelCarrito(idProducto: number): void {
    console.log('🗑️ Eliminando producto del carrito:', idProducto);
    // TODO: Implementar con servicio de carrito
    this.itemsCarrito = this.itemsCarrito.filter(item => item.producto.idProducto !== idProducto);
    this.actualizarTotalesCarrito();
  }

  aumentarCantidad(idProducto: number): void {
    console.log('➕ Aumentando cantidad:', idProducto);
    const item = this.itemsCarrito.find(i => i.producto.idProducto === idProducto);
    if (item) {
      item.cantidad++;
      item.subtotal = item.cantidad * item.producto.precioUnitario;
      this.actualizarTotalesCarrito();
    }
  }

  disminuirCantidad(idProducto: number): void {
    console.log('➖ Disminuyendo cantidad:', idProducto);
    const item = this.itemsCarrito.find(i => i.producto.idProducto === idProducto);
    if (item && item.cantidad > 1) {
      item.cantidad--;
      item.subtotal = item.cantidad * item.producto.precioUnitario;
      this.actualizarTotalesCarrito();
    } else if (item && item.cantidad === 1) {
      this.eliminarDelCarrito(idProducto);
    }
  }

  limpiarCarrito(): void {
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      console.log('🧹 Limpiando carrito...');
      this.itemsCarrito = [];
      this.cantidadItemsCarrito = 0;
      this.actualizarTotalesCarrito();
      this.mostrarCarrito = false;
    }
  }

  private actualizarTotalesCarrito(): void {
    const subtotal = this.itemsCarrito.reduce((total, item) => total + item.subtotal, 0);
    const iva = subtotal * 0.19;
    const total = subtotal + iva;

    this.totalCarrito = {
      subtotal: Math.round(subtotal * 100) / 100,
      iva: Math.round(iva * 100) / 100,
      total: Math.round(total * 100) / 100
    };

    this.cantidadItemsCarrito = this.itemsCarrito.reduce((total, item) => total + item.cantidad, 0);
  }

  // ==========================================
  // MÉTODOS DE UI Y UX
  // ==========================================

  toggleSidebar(): void {
    console.log('📱 Toggle sidebar móvil');
    // TODO: Implementar toggle del sidebar en móvil
  }

  toggleNotificaciones(): void {
    console.log('🔔 Toggle notificaciones');
    // TODO: Implementar panel de notificaciones
  }

  verPerfil(event: Event): void {
    event.preventDefault();
    console.log('👤 Ver perfil de usuario');
    // TODO: Implementar navegación al perfil
  }

  configuracion(event: Event): void {
    event.preventDefault();
    console.log('⚙️ Configuración');
    // TODO: Implementar página de configuración
  }

  ayuda(event: Event): void {
    event.preventDefault();
    console.log('❓ Ayuda');
    // TODO: Implementar página de ayuda
  }

  cerrarSesion(event: Event): void {
    event.preventDefault();
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      console.log('👋 Cerrando sesión...');
      // TODO: Implementar logout real
      this.usuarioActual = null;
      // this.router.navigate(['/login']);
    }
  }

  // ==========================================
  // MÉTODOS DE TRACKBY PARA PERFORMANCE
  // ==========================================

  trackByProductId(index: number, item: ItemCarrito): number {
    return item.producto.idProducto!;
  }
}
