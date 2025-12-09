// ==========================================================
//  Tipos para GET /carrito/ordenes/usuario/{usuId}
// ==========================================================

import type { ProductoDTO } from "@/types/productos/productosDTO";

// ITEM dentro del carrito
export interface OrdenItemDTO {
  item_id: number;
  cart_id: number;
  prod_id: number;
  item_cantidad: number;
  item_precio: string;
  item_subtotal: string;
  producto: ProductoDTO;
}

// Carrito asociado a la orden
export interface OrdenCarritoDTO {
  cart_id: number;
  usu_id: number;
  cart_total: string;
  cart_estado: number;
  cart_fecha: string;
  items: OrdenItemDTO[];
}

// Usuario asociado a la orden
export interface OrdenUsuarioDTO {
  usu_id: number;
  usu_nombre: string;
  usu_apellido: string;
  usu_correo: string;
  usu_telefono: string;
  usu_estado: number;
  usu_fecha_registro: string;
  usu_password: string; // así viene en el JSON
}

// Orden principal
export interface OrdenUsuarioItemDTO {
  ord_id: number;
  cart_id: number;
  usu_id: number;
  ord_total: string;
  ord_estado: number;
  ord_fecha: string;

  carrito: OrdenCarritoDTO;
  usuario: OrdenUsuarioDTO;
}

//  RESPUESTA FINAL: un array de órdenes
export type OrdenesUsuarioResponseDTO = OrdenUsuarioItemDTO[];
// ==========================================================
//  Tipo para GET /seguimiento/{ord_id}
// ==========================================================

export interface SeguimientoOrdenDTO {
  seg_id: number;
  ord_id: number;
  seg_estado: number;
  seg_detalle: string;
  seg_eta: number;
  seg_fecha: string; // viene como ISO string
}
