<!-- app/pages/login/registrar-usuario.vue -->
<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        title="Crear cuenta"
        description="Registra tus datos para crear una cuenta nueva."
        icon="i-lucide-user-plus"
        :schema="schema"
        :fields="fields"
        :submit="{
          label: 'Registrarme',
          block: true
        }"
        :loading="isLoading"
        @submit="onSubmit"
      >
        <!-- Mensaje de error -->
        <template #validation>
          <UAlert
            v-if="errorMsg"
            color="error"
            icon="i-lucide-alert-triangle"
            :title="errorMsg"
            class="mt-2"
          />
        </template>

        <!-- Footer opcional -->
        <template #footer>
          <p class="text-sm text-center text-muted">
            ¿Ya tienes cuenta?
            <ULink to="/login" class="text-primary font-medium">
              Inicia sesión
            </ULink>
          </p>
        </template>
      </UAuthForm>
    </UPageCard>
  </div>
</template>

<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent, AuthFormField } from '@nuxt/ui'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '#imports'
import { useRegistrarUsuario } from '@/composables/login/registrar-usuario'
import type { LoginRegisterRequest } from '@/types/login/registrarUsuarioDTO'

const router = useRouter()
const toast = useToast()
const { registrarUsuario } = useRegistrarUsuario()

const isLoading = ref(false)
const errorMsg = ref<string | null>(null)

// ==========================
// Campos del formulario
// ==========================
const fields: AuthFormField[] = [
  {
    name: 'usu_nombre',
    type: 'text',
    label: 'Nombre',
    placeholder: 'Ingresa tu nombre',
    required: true
  },
  {
    name: 'usu_apellido',
    type: 'text',
    label: 'Apellido',
    placeholder: 'Ingresa tu apellido',
    required: true
  },
  {
    name: 'usu_correo',
    type: 'email',
    label: 'Correo electrónico',
    placeholder: 'Ingresa tu correo',
    required: true
  },
  {
    name: 'usu_telefono',
    type: 'text',
    label: 'Teléfono',
    placeholder: 'Ingresa tu número de teléfono'
  },
  {
    name: 'password',
    type: 'password',
    label: 'Contraseña',
    placeholder: 'Crea una contraseña',
    required: true
  }
]

// ==========================
// Validación con Zod
// ==========================
const schema = z.object({
  usu_nombre: z.string().min(1, 'El nombre es obligatorio'),
  usu_apellido: z.string().min(1, 'El apellido es obligatorio'),
  usu_correo: z
    .string()
    .email('Correo inválido'),
  usu_telefono: z
    .string()
    .min(7, 'El teléfono es muy corto')
    .max(20, 'El teléfono es muy largo')
    .optional()
    .or(z.literal('')), // permitir vacío
  password: z
    .string()
    .min(4, 'La contraseña debe tener al menos 4 caracteres')
})

type Schema = z.output<typeof schema>

// ==========================
// Submit del formulario
// ==========================
const onSubmit = async (payload: FormSubmitEvent<Schema>) => {
  errorMsg.value = null
  isLoading.value = true

  try {
    const data = payload.data

    const body: LoginRegisterRequest = {
      usu_nombre: data.usu_nombre,
      usu_apellido: data.usu_apellido,
      usu_correo: data.usu_correo,
      password: data.password,
      usu_telefono: data.usu_telefono || ''
    }

    const response = await registrarUsuario(body)

    console.log('RESPUESTA REGISTRO:', response)

    toast.add({
      title: 'Registro exitoso',
      description: 'Tu cuenta ha sido creada correctamente.',
      color: 'success'
    })

    // Opcional: redirigir al login
    await router.push('/login')
  } catch (err: any) {
    console.error('Error al registrar usuario:', err)
    errorMsg.value =
      err?.data?.message ||
      err?.message ||
      'Ocurrió un error al registrar el usuario.'
  } finally {
    isLoading.value = false
  }
}
</script>
