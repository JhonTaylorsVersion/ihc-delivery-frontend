<template>
  <div class="min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900">
    <div class="max-w-4xl mx-auto space-y-6">
      <!-- ERROR -->
      <UAlert
        v-if="error"
        color="error"
        icon="i-lucide-alert-triangle"
        title="Error al cargar el seguimiento"
        :description="String(error)"
      />

      <!-- CARD PRINCIPAL -->
      <div
        class="bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-200 dark:border-gray-800 overflow-hidden"
      >
        <!-- CABECERA -->
        <div
          class="px-8 py-6 flex items-start justify-between gap-4 border-b border-gray-200 dark:border-gray-800"
        >
          <div class="space-y-1">
            <p class="text-sm text-gray-500 dark:text-gray-400">Llega el</p>
            <h1 class="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              <!-- FECHA DINÁMICA -->
              {{ fechaLabel }}
            </h1>
          </div>

          <!-- IMÁGENES DE PRODUCTOS (por ahora estático, luego lo puedes enlazar a la orden) -->
          <div class="flex gap-3">
            <div
              class="w-16 h-16 rounded-md bg-gray-100 dark:bg-gray-800 overflow-hidden flex items-center justify-center"
            >
              <img
                src="https://via.placeholder.com/80x80"
                alt="Producto 1"
                class="w-full h-full object-cover"
              />
            </div>
            <div
              class="w-16 h-16 rounded-md bg-gray-100 dark:bg-gray-800 overflow-hidden flex items-center justify-center"
            >
              <img
                src="https://via.placeholder.com/80x80"
                alt="Producto 2"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <!-- LINK VER TUS PEDIDOS -->
          <NuxtLink
            to="/ordenes"
            class="text-sm text-blue-600 dark:text-blue-400 hover:underline mt-1"
          >
            Ver tus pedidos
          </NuxtLink>
        </div>

        <!-- SECCIÓN ESTADO + TIMELINE -->
        <div class="px-8 py-8">
          <!-- ESTADO PRINCIPAL -->
          <h2
            class="text-2xl font-semibold text-center text-gray-900 dark:text-gray-100"
          >
            {{ estadoLabel }}
          </h2>

          <p
            class="text-center mt-2 text-gray-700 dark:text-gray-300 text-sm sm:text-base"
          >
            {{ detalleLabel }}
          </p>

          <!-- TIMELINE (por ahora estático visualmente; luego podemos ligarlo a seg_estado) -->
          <div class="mt-8">
            <!-- Línea y puntos -->
            <div class="relative flex items-center justify-between">
              <!-- Línea base -->
              <div
                class="absolute left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 rounded-full"
              ></div>

              <!-- Línea completada (hasta "Enviados") -->
              <div
                class="absolute left-0 h-1 bg-emerald-500 rounded-full w-1/2"
              ></div>

              <!-- Paso 1 -->
              <div class="relative z-10 flex items-center justify-center">
                <div
                  class="w-6 h-6 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center"
                >
                  <span class="w-3 h-3 rounded-full bg-white"></span>
                </div>
              </div>

              <!-- Paso 2 -->
              <div class="relative z-10 flex items-center justify-center">
                <div
                  class="w-6 h-6 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center"
                >
                  <span class="w-3 h-3 rounded-full bg-white"></span>
                </div>
              </div>

              <!-- Paso 3 -->
              <div class="relative z-10 flex items-center justify-center">
                <div
                  class="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-900"
                ></div>
              </div>

              <!-- Paso 4 -->
              <div class="relative z-10 flex items-center justify-center">
                <div
                  class="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-900"
                ></div>
              </div>
            </div>

            <!-- Labels -->
            <div
              class="mt-4 flex justify-between text-xs sm:text-sm text-gray-700 dark:text-gray-300"
            >
              <span class="text-center flex-1">Comprados</span>
              <span class="text-center flex-1">Enviados</span>
              <span class="text-center flex-1">En reparto</span>
              <span class="text-center flex-1">Entregados</span>
            </div>
          </div>

          <!-- BOTÓN COMPRAR DE NUEVO -->
          <div class="mt-8">
            <UButton
              block
              color="neutral"
              variant="solid"
              class="bg-gray-50 text-gray-900 border border-gray-200 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 dark:hover:bg-gray-700"
            >
              Comprar de nuevo
            </UButton>
          </div>
        </div>
      </div>

      <!-- INFO EXTRA (ENVIADO CON, RASTREO, DIRECCIÓN, ETC.) -->
      <div class="space-y-4">
        <div
          class="bg-white dark:bg-gray-900 rounded-xl shadow border border-gray-200 dark:border-gray-800 px-6 py-5 space-y-2"
        >
          <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Enviado con PASAREX
          </h3>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            ID de rastreo:
            <span class="font-mono text-gray-900 dark:text-gray-100">
              AMZPSR010349098
            </span>
          </p>
          <NuxtLink
            to="#"
            class="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Ver todas las actualizaciones
          </NuxtLink>
        </div>

        <div
          class="bg-white dark:bg-gray-900 rounded-xl shadow border border-gray-200 dark:border-gray-800 px-6 py-5 space-y-2"
        >
          <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Dirección de envío
          </h3>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            Nombre del cliente<br />
            Calle de ejemplo 123<br />
            Ciudad, Provincia<br />
            Código Postal, País
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import type { SeguimientoOrdenDTO } from "@/types/ordenes/ordenesUsuarioDTO";
import { useOrdenesUsuarios } from "@/composables/ordenes/ordenesUsuarios";
const route = useRoute();
const { obtenerSeguimientoPorOrden } = useOrdenesUsuarios();

const seguimiento = ref<SeguimientoOrdenDTO | null>(null);
const loading = ref(true);
const error = ref<unknown | null>(null);

// Tomamos el ordId desde query (?ordId=5) o params si algún día haces /ordenes/rastarOrden/5
const ordId = computed(() => {
  const raw = (route.query.id ?? route.params.id) as
    | string
    | string[]
    | undefined;

  const value = Array.isArray(raw) ? raw[0] : raw;
  const num = Number(value);

  console.log("🔍 ordId desde la ruta:", raw, "→", num); // opcional para debug

  return Number.isFinite(num) ? num : null;
});

// Etiqueta amigable según seg_estado
const estadoLabel = computed(() => {
  if (!seguimiento.value) return "En proceso";

  switch (seguimiento.value.seg_estado) {
    case 0:
      return "Comprado";
    case 1:
      return "Enviado";
    case 2:
      return "En reparto";
    case 3:
      return "Entregado";
    default:
      return "En proceso";
  }
});

// Detalle del seguimiento
const detalleLabel = computed(
  () => seguimiento.value?.seg_detalle ?? "Actualizando estado de tu paquete..."
);

// Fecha estimada simple (día + mes en español)
const fechaLabel = computed(() => {
  if (!seguimiento.value) return "—";
  const fecha = new Date(seguimiento.value.seg_fecha);
  return fecha.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
  });
});

onMounted(async () => {
  if (!ordId.value) {
    loading.value = false;
    return;
  }

  try {
    const resp = await obtenerSeguimientoPorOrden(ordId.value);

    console.log("📦 Seguimiento recibido:", resp); // 👈 LOG DEL ENDPOINT

    seguimiento.value = resp;
  } catch (err) {
    console.error("Error al cargar seguimiento:", err);
    error.value = err;
  } finally {
    loading.value = false;
  }
});
</script>
