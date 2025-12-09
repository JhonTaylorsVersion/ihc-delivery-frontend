// app/composables/carrito/carritoProductos.ts
import { useApi } from "@/composables/api/api";
import type {
  CarritoAddRequestDTO,
  CarritoAddResponseDTO,
  CarritoGetResponseDTO,
  CarritoPatchItemRequestDTO,
  CarritoPatchItemResultDTO,
  CarritoDeleteItemResultDTO,
  CarritoPagarRequestDTO,
  CarritoPagarResultDTO,
} from "@/types/carrito/carritoProductosDTO";

export const useCarritoProductos = () => {
  const { post, get, patch, delete: del } = useApi();

  /**
   * Agregar producto al carrito
   * POST /carrito/add
   */
  const agregarProductoAlCarrito = async (data: CarritoAddRequestDTO) => {
    try {
      const response = await post<CarritoAddResponseDTO, CarritoAddRequestDTO>(
        "/carrito/add",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Error al agregar producto al carrito:", error);
      throw error;
    }
  };
  /**
   * Obtener carrito por usuario
   * GET /carrito/{usuId}
   */
  const obtenerCarritoPorUsuario = async (usuId: number) => {
    try {
      const response = await get<CarritoGetResponseDTO>(`/carrito/${usuId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response;
    } catch (error) {
      console.error("Error al obtener carrito:", error);
      throw error;
    }
  };
  /**
   * Actualizar cantidad de un item del carrito
   * PATCH /carrito/item
   */
  const actualizarItemDelCarrito = async (data: CarritoPatchItemRequestDTO) => {
    try {
      const response = await patch<
        CarritoPatchItemResultDTO,
        CarritoPatchItemRequestDTO
      >("/carrito/item", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response;
    } catch (error) {
      console.error("Error al actualizar item del carrito:", error);
      throw error;
    }
  };
  /**
   * Eliminar un item del carrito
   * DELETE /carrito/item/{itemId}
   */
  const eliminarItemDelCarrito = async (itemId: number) => {
    try {
      const response = await del<CarritoDeleteItemResultDTO, undefined>(
        `/carrito/item/${itemId}`,
        undefined,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Error al eliminar item del carrito:", error);
      throw error;
    }
  };
  /**
   * Pagar el carrito del usuario
   * POST /carrito/pagar
   */
  const pagarCarrito = async (data: CarritoPagarRequestDTO) => {
    try {
      const response = await post<
        CarritoPagarResultDTO,
        CarritoPagarRequestDTO
      >("/carrito/pagar", data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response;
    } catch (error) {
      console.error("Error al pagar el carrito:", error);
      throw error;
    }
  };

  return {
    agregarProductoAlCarrito,
    obtenerCarritoPorUsuario,
    actualizarItemDelCarrito,
    eliminarItemDelCarrito,
    pagarCarrito,
  };
};
