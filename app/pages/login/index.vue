<template> 
  <div class="flex min-h-screen items-center justify-center p-4">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        title="Iniciar sesión"
        description="Ingresa tus credenciales para continuar."
        icon="i-lucide-lock"
        :schema="schema"
        :fields="fields"
        @submit="onSubmit"
      >
        <!-- MENSAJE DE ERROR -->
        <template #validation>
          <UAlert
            v-if="errorMsg"
            color="error"
            icon="i-lucide-alert-triangle"
            :title="errorMsg"
            class="mb-2"
          />
        </template>

        <!-- FOOTER: Aquí va la opción de registro -->
        <template #footer>
          <p class="text-sm text-center text-muted">
            ¿No tienes una cuenta?
            <ULink
              to="/login/registrar-usuario"
              class="text-primary font-medium hover:underline"
            >
              Registrarse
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
import { useLogin } from '@/composables/login/login'

const router = useRouter()
const { login } = useLogin()

const errorMsg = ref<string | null>(null)

// Campos del formulario (usan el estado interno de UAuthForm)
const fields: AuthFormField[] = [
  {
    name: 'correo',
    type: 'email',
    label: 'Correo',
    placeholder: 'Ingresa tu correo',
    required: true
  },
  {
    name: 'password',
    type: 'password',
    label: 'Contraseña',
    placeholder: 'Ingresa tu contraseña',
    required: true
  }
]

// Validación con zod
const schema = z.object({
  correo: z.string().email('Correo inválido'),
  password: z.string().min(4, 'Debe tener al menos 4 caracteres')
})

type Schema = z.output<typeof schema>

// Se ejecuta cuando el usuario envía el formulario
const onSubmit = async (payload: FormSubmitEvent<Schema>) => {
  errorMsg.value = null

  try {
    const { correo, password } = payload.data

    const response = await login({
      correo,
      password
    })

    console.log('RESPUESTA LOGIN:', response)

    // ✅ Si el login es válido, redirigimos a /productos
    await router.push('/productos')
  } catch (err: any) {
    console.error('Error en login:', err)

    // Intenta tomar el mensaje del backend (NestJS/Nuxt API) o usa uno genérico
    errorMsg.value =
      err?.message ||
      err?.data?.message ||
      'Error al iniciar sesión, verifica tus credenciales.'
  }
}
</script>
