import { Producto } from './producto.model';

export interface Factura {
  idFactura?: number;
  nombreUsuario?: string;
  fecha?: Date;
  subtotal?: number;
  iva?: number;
  total?: number;
  metodoPago?: string;
  detallesFactura?: DetalleFactura[];
}

export interface DetalleFactura {
  idDetalle?: number;
  producto?: Producto;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
