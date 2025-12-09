// app/stores/login.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useCookie } from '#app' // 👈 IMPORTANTE en Nuxt 3

interface Usuario {
  usu_id: number
  usu_nombre: string
  usu_apellido: string
  usu_correo: string
  usu_telefono: string
  usu_estado: number
  usu_fecha_registro: string
}

export const useLoginStore = defineStore('login', () => {
  // 👇 Cookie para persistir el usuario
  const usuarioCookie = useCookie<Usuario | null>('kc-usuario', {
    sameSite: 'lax',
  })

  // Estado (inicializado desde la cookie)
  const usuario = ref<Usuario | null>(usuarioCookie.value || null)
  const message = ref<string | null>(null)

  // Acción: guardar datos del login
  function setLoginData(data: { message: string; usuario: Usuario }) {
    message.value = data.message
    usuario.value = data.usuario

    // 👇 Guardar también en la cookie
    usuarioCookie.value = data.usuario

    console.log('🟢 Datos guardados en el store:', usuario.value)
  }

  // Acción: limpiar sesión
  function logout() {
    usuario.value = null
    message.value = null

    // 👇 Limpiar cookie
    usuarioCookie.value = null
  }

  return {
    usuario,
    message,
    setLoginData,
    logout,
  }
})
