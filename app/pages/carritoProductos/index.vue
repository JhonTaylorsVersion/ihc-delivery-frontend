<template>
  <div class="min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900">
    <div class="max-w-full mx-auto space-y-6">
      <!-- ERROR -->
      <UAlert
        v-if="error"
        color="error"
        icon="i-lucide-alert-triangle"
        title="Error al cargar el carrito"
        :description="String(error)"
      />

      <!-- SKELETON -->
      <div v-if="pending && !carrito" class="space-y-4">
        <div class="flex justify-between items-center">
          <USkeleton class="h-6 w-40" />
          <USkeleton class="h-10 w-28" />
        </div>

        <div class="space-y-3">
          <UCard v-for="i in 3" :key="i">
            <div class="flex gap-4">
              <USkeleton class="h-20 w-20 rounded-lg" />
              <div class="flex-1 space-y-2">
                <USkeleton class="h-4 w-2/3" />
                <USkeleton class="h-3 w-1/2" />
                <USkeleton class="h-3 w-1/3" />
              </div>
            </div>
          </UCard>
        </div>
      </div>

      <!-- LISTA DE ITEMS + PANEL RESUMEN -->
      <div
        v-else-if="carrito"
        class="md:grid md:grid-cols-[minmax(0,8fr)_minmax(260px,3.5fr)] gap-20 items-start space-y-6 md:space-y-0"
      >
        <!-- COLUMNA IZQUIERDA -->
        <div class="space-y-6 ml-110">
          <!-- Header SIEMPRE visible -->
          <div
            class="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 pb-3"
          >
            <div>
              <h2
                class="text-4xl font-semibold text-gray-900 dark:text-gray-100"
              >
                Carrito de compras
              </h2>
            </div>

            <p class="text-lg font-medium text-gray-600 dark:text-gray-300">
              Precio
            </p>
          </div>

          <!-- ✅ SI HAY ITEMS -->
          <div v-if="hayItems" class="space-y-6">
            <template
              v-for="(item, index) in carrito.items"
              :key="item.item_id"
            >
              <!--  FILA DEL PRODUCTO -->
              <div
                class="flex items-start gap-6 border-b border-gray-200 dark:border-gray-800 pb-6"
              >
                <div
                  class="w-32 h-32 flex-shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800"
                >
                  <img
                    :src="item.producto.prod_imagen"
                    :alt="item.producto.prod_nombre"
                    class="w-full h-full object-cover"
                  />
                </div>

                <div class="flex-1 space-y-2">
                  <h3
                    class="text-base font-semibold text-gray-900 dark:text-gray-100"
                  >
                    {{ item.producto.prod_nombre }}
                  </h3>

                  <p class="text-sm text-gray-700 dark:text-gray-300">
                    {{ item.producto.prod_descripcion }}
                  </p>

                  <p
                    v-if="item.producto.prod_stock > 0"
                    class="text-sm"
                    :class="
                      item.producto.prod_stock <= 5
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    "
                  >
                    <span v-if="item.producto.prod_stock <= 5">
                      Solo quedan {{ item.producto.prod_stock }} en stock.
                    </span>
                    <span v-else>En stock.</span>
                  </p>

                  <div
                    class="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <div
                      class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-gray-100 dark:bg-gray-800 dark:border-gray-700"
                    >
                      <!-- BOTÓN ELIMINAR -->
                      <button
                        type="button"
                        class="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        @click="onEliminarItem(item.item_id)"
                      >
                        <i
                          class="i-lucide-trash-2 text-[15px] text-gray-600 dark:text-gray-300"
                        />
                      </button>

                      <!-- CONTADOR -->
                      <div class="flex items-center gap-3">
                        <!-- BOTÓN DECREMENTAR -->
                        <button
                          type="button"
                          class="px-2 py-0.5 rounded-full border border-gray-300 text-xs hover:bg-gray-100 dark:border-gray-400 dark:text-gray-200 dark:hover:bg-gray-800/70 transition"
                          @click="onDecrementarCantidad(item.item_id)"
                        >
                          -
                        </button>

                        <span
                          class="min-w-[1.5rem] text-center font-medium text-gray-900 dark:text-gray-100"
                        >
                          {{ item.item_cantidad }}
                        </span>

                        <!-- BOTÓN INCREMENTAR -->
                        <button
                          type="button"
                          class="px-2 py-0.5 rounded-full border border-gray-300 text-xs hover:bg-gray-100 dark:border-gray-400 dark:text-gray-200 dark:hover:bg-gray-800/70 transition"
                          @click="onIncrementarCantidad(item.item_id)"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      class="text-xs text-blue-600 hover:underline dark:text-blue-400"
                      @click="onEliminarItem(item.item_id)"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div class="w-28 text-right">
                  <p
                    class="text-base font-semibold text-gray-900 dark:text-gray-100"
                  >
                    $ {{ Number(item.item_precio).toFixed(2) }}
                  </p>
                </div>
              </div>

              <!--  MENSAJE DE ITEM ELIMINADO ENTRE FILAS -->
              <div
                v-if="mensajeEliminado && indiceMensajeEliminado === index"
                class="pl-40 text-sm text-gray-900 dark:text-gray-100"
              >
                <span
                  class="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer font-semibold"
                  @click="irAlProductoEliminado"
                >
                  {{ mensajeEliminado }}
                </span>
                <span> se ha eliminado del Carrito.</span>
              </div>
            </template>

            <!-- SUBTOTAL FINAL -->
            <div
              class="flex justify-end pt-4 text-right text-lg font-medium text-gray-900 dark:text-gray-100 py-0!"
            >
              Subtotal ({{ carrito.items.length }} producto<span
                v-if="carrito.items.length > 1"
                >s</span
              >):
              <span class="font-semibold ml-2">
                $ {{ subtotalGeneral.toFixed(2) }}
              </span>
            </div>
          </div>

          <!-- ✅ SIN ITEMS (pero con todo el layout) -->
          <div v-else class="pt-8 space-y-4 text-sm">
            <div
              v-if="mensajeEliminado"
              class="text-gray-900 dark:text-gray-100"
            >
              <span
                class="font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                @click="irAlProductoEliminado"
              >
                {{ mensajeEliminado }}
              </span>
              <span> se ha eliminado del Carrito.</span>
            </div>

            <p class="text-gray-500 dark:text-gray-400">
              Tu carrito está vacío por el momento.
            </p>

            <UButton
              to="/productos"
              class="mt-2"
              color="primary"
              variant="soft"
              icon="i-lucide-arrow-left"
            >
              Volver a la tienda
            </UButton>

            <!-- Subtotal estilo Amazon pero en 0 -->
            <div
              class="flex justify-end pt-6 text-right text-lg font-medium text-gray-900 dark:text-gray-100"
            >
              Subtotal ({{ carrito.items.length }} producto<span
                v-if="carrito.items.length > 1"
                >s</span
              >):
              <span class="font-semibold ml-2">
                $ {{ subtotalGeneral.toFixed(2) }}
              </span>
            </div>
          </div>
        </div>

        <!-- ASIDE / RESUMEN -->
        <aside
          class="mt-4 md:mt-0 bg-white dark:bg-gray-900 rounded-xl shadow-md px-5 py-6 space-y-4 border border-gray-100 dark:border-gray-800 mr-100"
        >
          <div class="space-y-2">
            <p class="text-lg text-gray-500 dark:text-gray-400 mt-2">
              Tienes
              <span class="font-semibold">
                {{
                  carrito.items.reduce(
                    (acc, item) => acc + item.item_cantidad,
                    0
                  )
                }}
              </span>
              producto(s) en tu carrito.
            </p>
          </div>

          <div class="text-sm leading-relaxed">
            <p class="text-gray-700 dark:text-gray-200">
              Subtotal ({{ carrito.items.length }} producto<span
                v-if="carrito.items.length > 1"
                >s</span
              >):
              <span class="font-semibold text-gray-900 dark:text-gray-100">
                $ {{ subtotalGeneral.toFixed(2) }}
              </span>
            </p>
          </div>

          <UButton
            block
            :to="hayItems ? '/carritoProductos/pagarCarrito' : undefined"
            :disabled="!hayItems"
            class="mt-2 font-medium rounded-full py-2"
            :class="[
              hayItems
                ? '!bg-gray-800 text-white hover:!bg-gray-700 dark:!bg-gray-700 dark:hover:!bg-gray-600'
                : '!bg-gray-300 text-gray-600 cursor-not-allowed opacity-80 dark:!bg-gray-800/60 dark:text-gray-400',
            ]"
          >
            Proceder al pago
          </UButton>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useAsyncData } from "#app";
import { useCarritoProductos } from "@/composables/carrito/carritoProductos";
import type { CarritoGetResponseDTO } from "@/types/carrito/carritoProductosDTO";
import { useCarritoStore } from "@/stores/carrito";
import { useLoginStore } from "@/stores/login";
const router = useRouter();
const {
  obtenerCarritoPorUsuario,
  actualizarItemDelCarrito,
  eliminarItemDelCarrito,
} = useCarritoProductos();
const idProductoEliminado = ref<number | null>(null);
const carritoStore = useCarritoStore();

const loginStore = useLoginStore();
const usuId = computed(() => loginStore.usuario?.usu_id);
const mensajeEliminado = ref<string | null>(null);
const indiceMensajeEliminado = ref<number | null>(null);

// Cargar carrito del usuario
const {
  data: carrito,
  pending,
  error,
  refresh,
} = await useAsyncData<CarritoGetResponseDTO | null>(
  `carrito-${usuId.value}`,
  async () => {
    const resp = await obtenerCarritoPorUsuario(usuId.value as number);

    //  Forzar orden estable siempre igual (por item_id)
    resp.items = [...resp.items].sort((a, b) => a.item_id - b.item_id);
    // Si prefieres por prod_id:
    // resp.items = [...resp.items].sort((a, b) => a.prod_id - b.prod_id);

    // Actualizar contador global del carrito
    const totalItems = resp.items.reduce(
      (acc, item) => acc + item.item_cantidad,
      0
    );
    carritoStore.totalItems = totalItems;

    return resp;
  }
);

console.log("ID del usuario logueado:", usuId.value);

const handleRefresh = async () => {
  await refresh();
};
const subtotalGeneral = computed(() => {
  if (!carrito.value) return 0;

  return carrito.value.items.reduce(
    (acc, item) => acc + Number(item.item_subtotal),
    0
  );
});
const onEliminarItem = async (itemId: number) => {
  if (!carrito.value) return;

  const indexAntes = carrito.value.items.findIndex((i) => i.item_id === itemId);
  const item = carrito.value.items[indexAntes];
  if (!item) return;

  try {
    await eliminarItemDelCarrito(itemId);
    await refresh();

    // Guardamos el nombre del item eliminado
    mensajeEliminado.value = item.producto.prod_nombre;

    // Calcular en qué posición mostrar el mensaje
    const newLen = carrito.value?.items.length ?? 0;
    idProductoEliminado.value = item.producto.prod_id;

    if (newLen === 0) {
      // Si se vació el carrito, mostramos el mensaje solo arriba
      indiceMensajeEliminado.value = null;
    } else {
      // Posición donde debe aparecer el mensaje en la lista
      let pos = indexAntes - 1;

      if (pos < 0) pos = 0; // Eliminaste el primero
      if (pos >= newLen) pos = newLen - 1; // Eliminaste el último

      indiceMensajeEliminado.value = pos;
    }
  } catch (e) {
    console.error("Error al eliminar item del carrito:", e);
  }
};
// 3. Función para ir al producto
const irAlProductoEliminado = () => {
  if (idProductoEliminado.value) {
    navigateTo({
      path: "/productos",
      query: { resaltar: idProductoEliminado.value }, // Enviamos el ID en la URL
    });
  }
};

// Computeds de ayuda
const hayItems = computed(
  () => carrito.value && carrito.value.items.length > 0
);

const totalCarrito = computed(() => carrito.value?.cart_total ?? "0.00");
const onIncrementarCantidad = async (itemId: number) => {
  if (!carrito.value) return;

  const item = carrito.value.items.find((i) => i.item_id === itemId);
  if (!item) return;

  const nuevaCantidad = item.item_cantidad + 1;

  try {
    console.log(
      "➕ Incrementar cantidad del item:",
      itemId,
      "a",
      nuevaCantidad
    );

    await actualizarItemDelCarrito({
      item_id: itemId,
      cantidad: nuevaCantidad,
    });

    // Recargar carrito y contador global
    await refresh();
  } catch (e) {
    console.error("Error al incrementar cantidad del item:", e);
  }
};

const onDecrementarCantidad = async (itemId: number) => {
  if (!carrito.value) return;

  const item = carrito.value.items.find((i) => i.item_id === itemId);
  if (!item) return;

  // Evitar bajar de 1 (ajusta si tu backend permite 0)
  if (item.item_cantidad <= 1) {
    console.log("Cantidad mínima alcanzada para item:", itemId);
    return;
  }

  const nuevaCantidad = item.item_cantidad - 1;

  try {
    console.log(
      "➖ Decrementar cantidad del item:",
      itemId,
      "a",
      nuevaCantidad
    );

    await actualizarItemDelCarrito({
      item_id: itemId,
      cantidad: nuevaCantidad,
    });

    // Recargar carrito y contador global
    await refresh();
  } catch (e) {
    console.error("Error al decrementar cantidad del item:", e);
  }
};
</script>
