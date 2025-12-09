import type { ProductoDTO } from '@/types/productos/productosDTO'

/**
 * Body para el POST /carrito/add
 */
export interface CarritoAddRequestDTO {
  usu_id: number
  prod_id: number
  cantidad: number
}

/**
 * Item dentro del carrito (items[])
 */
export interface CarritoItemDTO {
  item_id: number
  cart_id: number
  prod_id: number
  item_cantidad: number
  item_precio: string
  item_subtotal: string
  producto: ProductoDTO
}

/**
 * Respuesta exitosa del POST /carrito/add
 */
export interface CarritoDTO {
  cart_id: number
  usu_id: number
  cart_total: string
  cart_estado: number
  cart_fecha: string // ISO date
  items: CarritoItemDTO[]
}

/**
 * Error 404 (o similares)
 */
export interface CarritoErrorDTO {
  message: string
  error: string
  statusCode: number
}

/**
 * Tipo unión para manejar éxito o error
 */
export type CarritoAddResponseDTO = CarritoDTO | CarritoErrorDTO
/**
 * Respuesta del GET /carrito/{usuId}
 */
export interface CarritoGetResponseDTO {
  cart_id: number
  usu_id: number
  cart_total: string
  cart_estado: number
  cart_fecha: string // ISO Date
  items: CarritoItemDTO[]
}
/**
 * Body para el PATCH /carrito/item
 */
export interface CarritoPatchItemRequestDTO {
  item_id: number
  cantidad: number
}

/**
 * Respuesta exitosa del PATCH /carrito/item
 */
export interface CarritoPatchItemResponseDTO {
  cart_id: number
  usu_id: number
  cart_total: string
  cart_estado: number
  cart_fecha: string // ISO date
}

/**
 * Tipo unión para manejar éxito o error en PATCH
 */
export type CarritoPatchItemResultDTO =
  | CarritoPatchItemResponseDTO
  | CarritoErrorDTO
/**
 * Respuesta exitosa del DELETE /carrito/item/{itemId}
 */
export interface CarritoDeleteItemResponseDTO {
  message: string
}

/**
 * Tipo unión para manejar éxito o error en DELETE
 */
export type CarritoDeleteItemResultDTO =
  | CarritoDeleteItemResponseDTO
  | CarritoErrorDTO
/**
 * Body para el POST /carrito/pagar
 */
export interface CarritoPagarRequestDTO {
  usu_id: number
}

/**
 * Orden generada al pagar el carrito
 */
export interface CarritoOrdenDTO {
  cart_id: number
  usu_id: number
  ord_total: string
  ord_id: number
  ord_estado: number
  ord_fecha: string // ISO date
}

/**
 * Respuesta exitosa del POST /carrito/pagar
 */
export interface CarritoPagarResponseDTO {
  message: string
  orden: CarritoOrdenDTO
}

/**
 * Tipo unión para manejar éxito o error en /carrito/pagar
 */
export type CarritoPagarResultDTO =
  | CarritoPagarResponseDTO
  | CarritoErrorDTO
