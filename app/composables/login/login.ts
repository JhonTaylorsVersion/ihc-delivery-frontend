import { useApi } from '@/composables/api/api'
import { useLoginStore } from '@/stores/login'

import type {
  LoginRequest,
  LoginResponse,
  LoginSuccessResponse,
  LoginErrorResponse
} from '@/types/login/loginDTO'

export const useLogin = () => {
  const api = useApi()
  const loginStore = useLoginStore()

  // ==========================
  // POST /auth/login
  // ==========================
  const login = async (data: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await api.post<LoginSuccessResponse, LoginRequest>(
        '/auth/login',
        data
      )

      // -------------------------------------
      // ⭐ SI LOGIN ES EXITOSO → GUARDAR EN STORE
      // -------------------------------------
      if ('token' in response || 'access_token' in response) {
  loginStore.setLoginData({
    message: response.message ?? 'Login exitoso',
    usuario: response.usuario!
  })
}

      return response

    } catch (error: any) {
      const err: LoginErrorResponse = {
        message: error?.data?.message || 'Error desconocido',
        error: error?.data?.error || 'Error',
        statusCode: error?.data?.statusCode || 500
      }

      // Lo lanzamos para que el componente maneje el error
      throw err
    }
  }

  return { login }
}
