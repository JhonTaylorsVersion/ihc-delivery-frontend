// ===========================
// REQUEST: POST /auth/register
// ===========================
export interface LoginRegisterRequest {
  usu_nombre: string
  usu_apellido: string
  usu_correo: string
  password: string
  usu_telefono: string
}

// ===========================
// USER RESPONSE: Usuario devuelto por el backend
// ===========================
export interface LoginRegisterUser {
  usu_nombre: string
  usu_apellido: string
  usu_correo: string
  usu_telefono: string
  usu_password: string
  usu_id: number
  usu_estado: number
  usu_fecha_registro: string 
}

// ===========================
// RESPONSE: Respuesta completa del server
// ===========================
export interface LoginRegisterResponse {
  message: string
  usuario: LoginRegisterUser
}
