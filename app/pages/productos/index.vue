<template>
  <div class="min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900">
    <div class="max-w-5xl mx-auto space-y-6 ">
      <!-- TÍTULO -->
      <header class="flex items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Productos
          </h1>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Lista de productos disponibles.
          </p>
        </div>

        <!--  Reemplaza el UButton suelto por este bloque -->
        <div class="flex gap-2">
          <UButton icon="i-lucide-plus" @click="modalOpen = true">
            Agregar producto
          </UButton>
        </div>
      </header>

      <!-- ERRORES -->
      <UAlert
        v-if="error"
        color="error"
        icon="i-lucide-alert-triangle"
        title="Error al cargar productos"
        :description="String(error)"
      />
      <!-- ERROR DE ELIMINACIÓN -->
      <UAlert
        v-if="errorEliminar"
        color="error"
        icon="i-lucide-x-circle"
        title="Error al eliminar producto"
        :description="errorEliminar"
        class="animate-fade-in"
      />

      <!-- SKELETON DE CARGA -->
      <div
        v-if="pending && !productos?.length"
        class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <UCard v-for="i in 6" :key="i">
          <div class="space-y-3">
            <USkeleton class="h-32 w-full rounded-lg" />
            <USkeleton class="h-4 w-2/3" />
            <USkeleton class="h-3 w-1/2" />
            <USkeleton class="h-3 w-1/3" />
          </div>
        </UCard>
      </div>

      <!-- LISTA DE PRODUCTOS -->
      <div
        v-else-if="productos && productos.length"
        class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <UCard
  v-for="producto in productos"
  :key="producto.prod_id"
  :id="`prod-${producto.prod_id}`"
  class="flex flex-col h-full transition-all duration-300"
  :class="{
    'kc-flash-highlight': highlightId === producto.prod_id,
  }"
>

          <div class="space-y-3 flex flex-col h-full">
            <!-- Imagen -->
            <div
              class="w-full h-40 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800"
            >
              <img
                :src="producto.prod_imagen"
                :alt="producto.prod_nombre"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- Info -->
            <div class="flex-1 space-y-1">
              <h2 class="font-semibold text-gray-900 dark:text-gray-100">
                {{ producto.prod_nombre }}
              </h2>
              <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {{ producto.prod_descripcion }}
              </p>
            </div>

            <!-- Precio y stock -->
            <div
              class="flex items-center justify-between pt-2 border-t border-gray-200/70 dark:border-gray-800/70"
            >
              <span class="font-semibold text-primary">
                $ {{ Number(producto.prod_precio).toFixed(2) }}
              </span>
              <span class="text-xs text-gray-600 dark:text-gray-400">
                Stock: {{ producto.prod_stock }}
              </span>
            </div>

            <div class="pt-3 flex items-center gap-2">
              <!-- BOTÓN AÑADIR AL CARRITO -->
              <UButton
                color="primary"
                variant="ghost"
                icon="i-lucide-plus"
                class="!p-2"
                @click="agregarAlCarrito(producto.prod_id)"
              />

              <!-- BOTÓN ACTUALIZAR -->
              <UButton
                color="primary"
                variant="soft"
                icon="i-lucide-pencil"
                class="flex-1"
                @click="actualizarProducto(producto.prod_id)"
              >
                Actualizar
              </UButton>

              <!-- ICONO ELIMINAR -->
              <UButton
                color="error"
                variant="ghost"
                icon="i-lucide-trash"
                @click="pedirConfirmacionEliminar(producto)"
                class="!p-2"
              />
            </div>
          </div>
        </UCard>
      </div>

      <!-- SIN PRODUCTOS -->
      <div
        v-else
        class="flex flex-col items-center justify-center py-16 text-center text-gray-500 dark:text-gray-400"
      >
        <i class="i-lucide-package-open text-4xl mb-3" />
        <p class="text-sm">No hay productos registrados por el momento.</p>
      </div>
    </div>
  </div>
  <ModalAgregarProductos v-model:open="modalOpen" @saved="onProductoGuardado" />
  <ModalActualizarProductos
    v-model:open="modalActualizarOpen"
    :producto-id="productoSeleccionadoId"
    @saved="onProductoActualizado"
  />
  <!-- Modal de confirmación de eliminación -->
  <UModal
    v-model:open="modalConfirmDeleteOpen"
    title="Eliminar producto"
    description="Confirma la eliminación del producto."
  >
    <template #body>
      <div class="space-y-4">
        <p class="text-sm text-gray-700 dark:text-gray-300">
          ¿Seguro que deseas eliminar el producto
          <span class="font-semibold">
            “{{ productoAEliminar?.prod_nombre }}”
          </span>
          ?
        </p>
        <p class="text-xs text-gray-500 dark:text-gray-400">
          Esta acción no se puede deshacer.
        </p>

        <div class="flex justify-end gap-2 pt-4">
          <UButton color="neutral" variant="ghost" @click="cancelarEliminacion">
            Cancelar
          </UButton>

          <UButton
            color="error"
            :loading="eliminando"
            icon="i-lucide-trash"
            @click="confirmarEliminacion"
          >
            Eliminar
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { useAsyncData } from "#app";
import { useProductos } from "@/composables/productos/productos";
import type {
  ProductoDTO,
  ProductoPostResponse,
} from "@/types/productos/productosDTO";
import ModalAgregarProductos from "@/components/productos/ModalAgregarProductos.vue";
import ModalActualizarProductos from "@/components/productos/ModalActualizarProductos.vue";
import { useCarritoProductos } from "@/composables/carrito/carritoProductos";
import { useCarritoStore } from "@/stores/carrito";
import { useRoute } from "vue-router";
const route = useRoute();
const highlightId = ref<number | null>(null);
const carritoStore = useCarritoStore();

const { agregarProductoAlCarrito } = useCarritoProductos();

const modalOpen = ref(false);
const modalActualizarOpen = ref(false);
const productoSeleccionadoId = ref<number | null>(null);
const modalConfirmDeleteOpen = ref(false);
const productoAEliminar = ref<ProductoDTO | null>(null);
const eliminando = ref(false);
const errorEliminar = ref<string | null>(null);
const pedirConfirmacionEliminar = (producto: ProductoDTO) => {
  productoAEliminar.value = producto;
  modalConfirmDeleteOpen.value = true;
};

const { obtenerProductos } = useProductos();

// Carga SSR/CSR con estado reactivo
const {
  data: productos,
  pending,
  error,
  refresh,
} = await useAsyncData<ProductoDTO[]>("productos", () => obtenerProductos());
const handleRefresh = () => refresh();
const onProductoGuardado = async (producto: ProductoPostResponse) => {
  // opción sencilla: recargar la lista desde el backend
  await refresh();
};
const actualizarProducto = (id: number) => {
  console.log("Actualizar producto ID:", id);
  productoSeleccionadoId.value = id;
  modalActualizarOpen.value = true;
};
const onProductoActualizado = async () => {
  await refresh();
};
const { eliminarProducto: eliminarProductoAPI } = useProductos();

const confirmarEliminacion = async () => {
  if (!productoAEliminar.value) return;

  try {
    eliminando.value = true;
    errorEliminar.value = null; // limpiar error anterior

    await eliminarProductoAPI(productoAEliminar.value.prod_id);
    await refresh();
  } catch (error: any) {
    console.error("Error al eliminar producto:", error);

    errorEliminar.value =
      error?.data?.message ||
      error?.message ||
      "Ocurrió un error al eliminar el producto.";
  } finally {
    modalConfirmDeleteOpen.value = false;
    productoAEliminar.value = null;
    eliminando.value = false;
  }
};

const cancelarEliminacion = () => {
  modalConfirmDeleteOpen.value = false;
  productoAEliminar.value = null;
};
watch([error, errorEliminar], ([err1, err2]) => {
  if (err1) {
    setTimeout(() => {
      error.value = undefined;
    }, 5000);
  }

  if (err2) {
    setTimeout(() => {
      errorEliminar.value = null;
    }, 5000);
  }
});
const agregarAlCarrito = async (id: number) => {
  try {
    const resp = await agregarProductoAlCarrito({
      usu_id: 3, // luego lo tomas del usuario logueado
      prod_id: id,
      cantidad: 1,
    });

    console.log("Carrito actualizado:", resp);

    // ⬇️ ACTUALIZA EL STORE GLOBAL
    carritoStore.incrementar(1);
    // si luego manejas cantidades dinámicas, usas la cantidad real
  } catch (error) {
    console.error("Error al agregar al carrito:", error);
  }
};
// Observamos cuando los productos carguen para aplicar el efecto
watch(
  () => productos.value,
  (newVal) => {
    if (newVal && route.query.resaltar) {
      const id = Number(route.query.resaltar);
      highlightId.value = id;

      // Esperamos un tick para que el DOM se renderice
      nextTick(() => {
        const elemento = document.getElementById(`prod-${id}`);
        if (elemento) {
          // 1. Scroll suave hacia el producto
          elemento.scrollIntoView({ behavior: "smooth", block: "center" });

          // 2. Quitamos el resaltado después de 2 segundos
          setTimeout(() => {
            highlightId.value = null;
          }, 4000);
        }
      });
    }
  },
  { immediate: true } // Para que corra si los productos ya estaban en caché
);
</script>
<style scoped>
/* --------------------------------------------
   1. COLORES SEGÚN MODO CLARO / OSCURO
--------------------------------------------- */
:global(:root) {
  --kc-highlight-color: rgba(16, 185, 129, 0.45); /* emerald-500 */
  --kc-highlight-color-strong: rgba(16, 185, 129, 0.75);
}

:global(.dark) {
  --kc-highlight-color: rgba(5, 150, 105, 0.35); /* emerald-600 */
  --kc-highlight-color-strong: rgba(5, 150, 105, 0.65);
}

/* --------------------------------------------
   2. ANIMACIÓN
--------------------------------------------- */
@keyframes kc-flash-highlight {
  0% {
    box-shadow: 0 0 0 0 var(--kc-highlight-color);
    transform: scale(1);
  }
  30% {
    box-shadow: 0 0 0 8px var(--kc-highlight-color-strong);
    transform: scale(1.015);
  }
  60% {
    box-shadow: 0 0 0 4px var(--kc-highlight-color);
    transform: scale(1.008);
  }
  100% {
    box-shadow: 0 0 0 0 var(--kc-highlight-color);
    transform: scale(1);
  }
}

/* --------------------------------------------
   3. CLASE DE DESTELLO
--------------------------------------------- */
.kc-flash-highlight {
  animation: kc-flash-highlight 1.35s ease-out 1;
  border-radius: 0.75rem; /* coincide con UCard */
}
</style>
