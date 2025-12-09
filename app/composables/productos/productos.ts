import { useApi } from "@/composables/api/api";
import type {
  ProductosResponse,
  ProductoPostDTO,
  ProductoPostResponse,
  ProductoByIdResponse,
  ProductoPatchDTO,
  ProductoPatchResponse,
  ProductoDeleteResponse,
} from "@/types/productos/productosDTO";

export const useProductos = () => {
  const { get, post, patch, delete: apiDelete } = useApi();

  /**
   * Obtener lista de productos
   * GET /productos
   */
  const obtenerProductos = async () => {
    try {
      const response = await get<ProductosResponse>("/productos");
      return response;
    } catch (error) {
      console.error("Error al obtener productos:", error);
      throw error;
    }
  };

  /**
   * Obtener producto por ID
   * GET /productos/{id}
   */
  const obtenerProductoPorId = async (id: number) => {
    try {
      const response = await get<ProductoByIdResponse>(`/productos/${id}`);
      return response;
    } catch (error) {
      console.error(`Error al obtener producto con id ${id}:`, error);
      throw error;
    }
  };

  /**
   * Crear un nuevo producto
   * POST /productos
   */
  const crearProducto = async (data: ProductoPostDTO) => {
    try {
      const response = await post<ProductoPostResponse, ProductoPostDTO>(
        "/productos",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Error al crear producto:", error);
      throw error;
    }
  };
  /**
   * Actualizar producto existente
   * PATCH /productos/{id}
   */
  const actualizarProducto = async (id: number, data: ProductoPatchDTO) => {
    try {
      const response = await patch<ProductoPatchResponse, ProductoPatchDTO>(
        `/productos/${id}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response;
    } catch (error) {
      console.error(`Error al actualizar producto con id ${id}:`, error);
      throw error;
    }
  };
  /**
   * Eliminar producto
   * DELETE /productos/{id}
   */
  const eliminarProducto = async (id: number) => {
    try {
      const response = await apiDelete<ProductoDeleteResponse>(
        `/productos/${id}`
      );
      return response;
    } catch (error) {
      console.error(`Error al eliminar producto con id ${id}:`, error);
      throw error;
    }
  };

  return {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
  };
};
