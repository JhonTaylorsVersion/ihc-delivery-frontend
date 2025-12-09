// app/types/productos/productosDTO.ts

// ===============================
// GET: Tipo de un solo producto
// ===============================
export interface ProductoDTO {
  prod_id: number;
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: string; // viene como string en la API
  prod_stock: number;
  prod_imagen: string;
  prod_estado: number;
  prod_fecha_registro: string; // ISO date
}

// Lista de productos
export type ProductosResponse = ProductoDTO[];
export type ProductoByIdResponse = ProductoDTO;

// ===============================
// POST: Crear producto
// ===============================

// Datos enviados al POST /productos
export interface ProductoPostDTO {
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: number;
  prod_stock: number;
  prod_imagen: string;
}

// Respuesta del servidor al crear un producto
export interface ProductoPostResponse {
  prod_id: number;
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: number;
  prod_stock: number;
  prod_imagen: string;
  prod_estado: number;
  prod_fecha_registro: string;
}
// ===============================
// PATCH: Actualizar producto
// ===============================

// Datos enviados al PATCH /productos/{id}
export interface ProductoPatchDTO {
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: number;
  prod_stock: number;
  prod_imagen: string;
}

// Respuesta del servidor al actualizar un producto
export interface ProductoPatchResponse {
  prod_id: number;
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: number;
  prod_stock: number;
  prod_imagen: string;
  prod_estado: number;
  prod_fecha_registro: string;
}
// ===============================
// DELETE: Eliminar producto
// ===============================

// Respuesta del servidor al eliminar un producto
export interface ProductoDeleteResponse {
  prod_nombre: string;
  prod_descripcion: string;
  prod_precio: string; // viene como string en la API
  prod_stock: number;
  prod_imagen: string;
  prod_estado: number;
  prod_fecha_registro: string; // ISO date
}
