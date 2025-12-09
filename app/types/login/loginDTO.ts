// =========================== 
// REQUEST: Datos enviados al POST /auth/login
// ===========================
export interface LoginRequest {
  correo: string
  password: string
}

// ===========================
// RESPONSE: Login exitoso
// ===========================
export interface LoginSuccessResponse {
  access_token: string
  message?: string // opcional
  usuario?: {
    usu_id: number
    usu_nombre: string
    usu_apellido: string
    usu_correo: string
    usu_telefono: string
    usu_estado: number
    usu_fecha_registro: string
  }
}

// ===========================
// RESPONSE: Error de login (401 Unauthorized)
// ===========================
export interface LoginErrorResponse {
  message: string
  error: string
  statusCode: number
}

// ===========================
// TIPO UNIFICADO
// ===========================
export type LoginResponse = LoginSuccessResponse | LoginErrorResponse
