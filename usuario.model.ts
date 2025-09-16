export interface Usuario {
  idUsuario?: number;
  nombre: string;
  correo: string;
  contrasena?: string;
  telefono?: string;
  rol?: Rol;
}

export interface Rol {
  idRol: number;
  nombreRol: string;
}
