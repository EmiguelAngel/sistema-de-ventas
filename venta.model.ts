export interface VentaRequest {
  idUsuario: number;
  items: ItemVenta[];
  datosPago: DatosPago;
}

export interface ItemVenta {
  idProducto: number;
  cantidad: number;
}

export interface DatosPago {
  metodoPago: string;
  numeroTarjeta?: string;
  nombreTitular?: string;
  codigoSeguridad?: string;
  mesVencimiento?: string;
  anoVencimiento?: string;
}

export interface VentaResponse {
  idFactura?: number;
  nombreUsuario?: string;
  fecha?: Date;
  subtotal?: number;
  iva?: number;
  total?: number;
  metodoPago?: string;
  items?: ItemFactura[];
  estado: string;
  mensaje: string;
}

export interface ItemFactura {
  idProducto: number;
  descripcionProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
