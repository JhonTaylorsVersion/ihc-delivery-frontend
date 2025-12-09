<template>
  <div class="min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-950">
    <div class="max-w-[1400px] mx-auto">
      <div
        class="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-4 mb-6"
      >
        <h1 class="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          Finalizar pedido (Checkout)
        </h1>
        <div class="text-sm text-gray-500 dark:text-gray-400">
          <i class="i-lucide-lock w-4 h-4 inline-block mr-1"></i> Pago seguro
        </div>
      </div>

      <div class="lg:grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <div class="space-y-6">
          <div
            class="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6"
          >
            <div class="flex justify-between items-start mb-2">
              <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100">
                1. Dirección de envío
              </h3>
              <button
                class="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Cambiar
              </button>
            </div>
            <div
              class="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-gray-100 dark:border-gray-700 ml-1"
            >
              <p class="font-semibold">Jhon Jairo Cacuango Araujo</p>
              <p>General Enriquez y 21 de Noviembre, N.A.</p>
              <p>Atuntaqui, Imbabura, 100201</p>
              <p>Ecuador</p>
            </div>
          </div>

          <div
            class="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6"
          >
            <div class="flex justify-between items-start mb-2">
              <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100">
                2. Método de pago
              </h3>
              <button
                class="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Cambiar
              </button>
            </div>
            <div
              class="text-sm text-gray-700 dark:text-gray-300 pl-4 border-l-2 border-gray-100 dark:border-gray-700 ml-1"
            >
              <div class="flex items-center gap-2">
                <i class="i-lucide-credit-card w-5 h-5 text-gray-500"></i>
                <span class="font-semibold">Visa</span> que termina en
                <span class="font-semibold">2849</span>
              </div>
              <p
                class="text-xs text-blue-600 dark:text-blue-400 mt-2 hover:underline cursor-pointer"
              >
                Utilizar una tarjeta de regalo, vale o código promocional
              </p>
            </div>
          </div>

          <div
            class="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-6"
          >
            <h3 class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
              3. Revisar artículos y envío
            </h3>

            <UAlert
              v-if="error"
              color="error"
              icon="i-lucide-alert-triangle"
              title="Error al cargar productos"
              :description="String(error)"
              class="mb-4"
            />

            <div v-if="pending && !carrito" class="space-y-4">
              <USkeleton class="h-24 w-full" v-for="i in 2" :key="i" />
            </div>

            <div
              v-else-if="carrito && carrito.items.length > 0"
              class="border border-gray-200 dark:border-gray-700 rounded-md p-4"
            >
              <div class="mb-4">
                <h4
                  class="text-lg font-bold text-emerald-700 dark:text-emerald-500"
                >
                  Llega el lunes, 22 de dic 2025
                </h4>
                <p class="text-sm text-gray-500">
                  Si realizas tu pedido en 4 horas y 52 minutos
                </p>
              </div>

              <div class="space-y-6">
                <div
                  v-for="item in carrito.items"
                  :key="item.item_id"
                  class="flex gap-4 border-b border-gray-100 dark:border-gray-800 last:border-0 pb-4 last:pb-0"
                >
                  <div
                    class="w-24 h-24 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden border border-gray-200 dark:border-gray-700"
                  >
                    <img
                      :src="item.producto.prod_imagen"
                      :alt="item.producto.prod_nombre"
                      class="w-full h-full object-cover"
                    />
                  </div>

                  <div class="flex-1">
                    <h4
                      class="font-bold text-gray-900 dark:text-gray-100 text-sm"
                    >
                      {{ item.producto.prod_nombre }}
                    </h4>
                    <p
                      class="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2"
                    >
                      {{ item.producto.prod_descripcion }}
                    </p>
                    <p
                      class="text-sm font-bold text-red-700 dark:text-red-400 mt-1"
                    >
                      $ {{ Number(item.producto.prod_precio).toFixed(2) }}
                    </p>

                    <div class="flex items-center gap-2 mt-2">
                      <UBadge color="neutral" variant="soft" size="xs">
                        Cant: {{ item.item_cantidad }}
                      </UBadge>
                      <button
                        class="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Cambiar
                      </button>
                    </div>
                  </div>

                  <div class="hidden sm:block text-sm">
                    <div class="flex items-center gap-2">
                      <input
                        type="radio"
                        checked
                        class="text-yellow-500 focus:ring-yellow-500"
                      />
                      <div>
                        <span
                          class="text-emerald-700 dark:text-emerald-500 font-bold block"
                          >Envío Estándar</span
                        >
                        <span class="text-xs text-gray-500"
                          >Gratis con Pedidos</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="text-center py-8">
              <p class="text-gray-500">No hay items para procesar.</p>
              <UButton to="/productos" variant="link"
                >Volver a la tienda</UButton
              >
            </div>
          </div>
        </div>

        <aside
          class="lg:sticky lg:top-20 bg-white dark:bg-gray-950/70 rounded-xl shadow-md px-5 py-6 space-y-4 border border-gray-100 dark:border-gray-800"
        >
          <p class="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Resumen del pedido
          </p>

          <div class="space-y-2 text-sm text-gray-700 dark:text-gray-200">
            <div class="flex justify-between">
              <span>Productos ({{ totalItems }}):</span>
              <span>$ {{ subtotal.toFixed(2) }}</span>
            </div>

            <div class="flex justify-between text-gray-500 dark:text-gray-400">
              <span>Envío:</span>
              <span>$ {{ costoEnvio.toFixed(2) }}</span>
            </div>

            <div class="flex justify-between text-gray-500 dark:text-gray-400">
              <span>Impuestos estimados:</span>
              <span>$ {{ impuestos.toFixed(2) }}</span>
            </div>

            <div
              class="border-t border-gray-200 dark:border-gray-800 pt-3 mt-2 flex justify-between text-base font-semibold text-emerald-700 dark:text-emerald-400"
            >
              <span>Total del pedido:</span>
              <span>$ {{ totalPagar.toFixed(2) }}</span>
            </div>
          </div>

          <UButton
            block
            size="lg"
            class="mt-2 font-semibold"
            color="primary"
            :disabled="totalItems === 0 || procesandoPago"
            :loading="procesandoPago"
            icon="i-lucide-lock"
            @click="onFinalizarPedido"
          >
            Finalizar pedido
          </UButton>

          <p
            class="text-[11px] text-gray-500 dark:text-gray-500 leading-relaxed"
          >
            Al realizar el pedido, aceptas los términos y condiciones de uso de
            esta aplicación de pedidos. Esta página es solo para fines
            académicos.
          </p>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useAsyncData, useRouter } from "#app";
import { useCarritoProductos } from "@/composables/carrito/carritoProductos";
import type {
  CarritoGetResponseDTO,
  CarritoPagarRequestDTO,
} from "@/types/carrito/carritoProductosDTO";
import { useLoginStore } from "@/stores/login";
import { useCarritoStore } from "@/stores/carrito";

// Setup inicial
const router = useRouter();
const loginStore = useLoginStore();
const carritoStore = useCarritoStore();
const { obtenerCarritoPorUsuario, pagarCarrito } = useCarritoProductos();

const usuId = computed(() => loginStore.usuario?.usu_id);
const procesandoPago = ref(false);

// Datos "Hardcoded" para simular Amazon (Envío e impuestos)
const costoEnvio = ref(0.0);
const impuestos = ref(0.0);

// Cargar carrito (misma lógica que en la página anterior para asegurar datos frescos)
const {
  data: carrito,
  pending,
  error,
} = await useAsyncData<CarritoGetResponseDTO | null>(
  `carrito-checkout-${usuId.value}`,
  async () => {
    if (!usuId.value) return null;
    const resp = await obtenerCarritoPorUsuario(usuId.value);
    resp.items = [...resp.items].sort((a, b) => a.item_id - b.item_id);
    return resp;
  }
);

// Computeds
const totalItems = computed(
  () =>
    carrito.value?.items.reduce((acc, item) => acc + item.item_cantidad, 0) || 0
);

const subtotal = computed(() => {
  if (!carrito.value) return 0;
  return carrito.value.items.reduce(
    (acc, item) => acc + Number(item.item_subtotal),
    0
  );
});

const totalPagar = computed(() => {
  return subtotal.value + costoEnvio.value + impuestos.value;
});

// Función mock para finalizar
const onFinalizarPedido = async () => {
  if (!usuId.value || !carrito.value) return;

  try {
    procesandoPago.value = true;

    const body: CarritoPagarRequestDTO = {
      usu_id: usuId.value!,
    };

    // Llamada a tu API
    await pagarCarrito(body);

    // ✅ AQUÍ ESTÁ EL CAMBIO: Redirigir a la página de pedidos
    // router.push('/carritoProductos/confirmacion');  <-- BORRA ESTO SI LO TENIAS

    await router.push("/ordenes"); // <-- AGREGA ESTO
  } catch (err) {
    console.error("Error al pagar el carrito:", err);
    // Podrías usar un toast aquí
    alert("Ocurrió un error al procesar el pago");
  } finally {
    procesandoPago.value = false;
  }
};
</script>
