import { useApi } from "@/composables/api/api";
import type {
  OrdenesUsuarioResponseDTO,
  SeguimientoOrdenDTO,
} from "@/types/ordenes/ordenesUsuarioDTO";

export const useOrdenesUsuarios = () => {
  const { get } = useApi();

  /**
   * Obtener órdenes de un usuario
   * GET /carrito/ordenes/usuario/{usuId}
   */
  const obtenerOrdenesPorUsuario = async (usuId: number) => {
    try {
      const response = await get<OrdenesUsuarioResponseDTO>(
        `/carrito/ordenes/usuario/${usuId}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Error al obtener órdenes del usuario:", error);
      throw error;
    }
  };
  /**
   * Obtener seguimiento de una orden
   * GET /seguimiento/{ord_id}
   */
  const obtenerSeguimientoPorOrden = async (ordId: number) => {
    try {
      const response = await get<SeguimientoOrdenDTO>(`/seguimiento/${ordId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return response;
    } catch (error) {
      console.error("Error al obtener seguimiento de la orden:", error);
      throw error;
    }
  };

  return {
    obtenerOrdenesPorUsuario,
    obtenerSeguimientoPorOrden,
  };
};
