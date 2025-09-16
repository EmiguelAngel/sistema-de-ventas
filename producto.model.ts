export interface Producto {
  idProducto?: number;
  cantidadDisponible: number;
  precioUnitario: number;
  descripcion: string;
  categoria: string;
}

export interface ProductoRequest {
  idProducto?: number;
  cantidadDisponible: number;
  precioUnitario: number;
  descripcion: string;
  categoria: string;
}
