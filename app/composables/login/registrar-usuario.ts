// app/composables/login/registrar-usuario.ts
import { useApi } from '@/composables/api/api'
import type {
  LoginRegisterRequest,
  LoginRegisterResponse
} from '@/types/login/registrarUsuarioDTO'

export const useRegistrarUsuario = () => {
  const { post } = useApi()

  /**
   * Registrar un nuevo usuario
   * POST /auth/register
   */
  const registrarUsuario = async (payload: LoginRegisterRequest) => {
    try {
      const response = await post<LoginRegisterResponse>(
        '/auth/register',
        payload,
        {
          // Opcionalmente puedes agregar headers:
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      return response
    } catch (error) {
      console.error('Error al registrar usuario:', error)
      throw error
    }
  }

  return {
    registrarUsuario
  }
}
