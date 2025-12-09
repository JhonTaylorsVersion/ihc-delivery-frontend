<template>
  <UModal
    v-model:open="isOpen"
    title="Actualizar producto"
    description="Completa la información para actualizar el producto."
  >
    <template #body>
      <!-- Loading -->
      <div v-if="loading" class="py-10 text-center space-y-3">
        <span class="block text-sm text-gray-500 dark:text-gray-400">
          Cargando producto...
        </span>
        <UProgress :value="30" size="xs" color="primary" />
      </div>

      <!-- Contenido -->
      <div v-else-if="producto" class="pt-2">
        <UAlert
          v-if="errorMsg"
          color="warning"
          icon="i-lucide-alert-circle"
          class="mb-4"
        >
          {{ errorMsg }}
        </UAlert>

        <!-- Contenido principal en columna -->
        <form class="space-y-6">
          <!-- INFORMACIÓN BÁSICA -->
          <section class="space-y-4">
            <p
              class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
            >
              Información básica
            </p>

            <div class="space-y-1">
              <label
                class="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Nombre del producto
              </label>
              <UInput
                v-model="producto.prod_nombre"
                placeholder="Nombre del producto"
              />
            </div>

            <div class="space-y-1">
              <label
                class="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Descripción
              </label>
              <UTextarea
                v-model="producto.prod_descripcion"
                :rows="3"
                placeholder="Describe brevemente el producto"
              />
            </div>
          </section>

          <!-- PRECIO Y STOCK -->
          <section class="space-y-3">
            <p
              class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
            >
              Detalles de inventario
            </p>

            <div class="grid gap-4 sm:grid-cols-2">
              <div class="space-y-1">
                <label
                  class="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Precio
                </label>
                <UInput
                  v-model="producto.prod_precio"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>

              <div class="space-y-1">
                <label
                  class="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Stock
                </label>
                <UInput
                  v-model="producto.prod_stock"
                  type="number"
                  min="0"
                  placeholder="0"
                />
              </div>
            </div>
          </section>

          <!-- IMAGEN + VISTA PREVIA -->
          <section class="space-y-3">
            <p
              class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
            >
              Imagen
            </p>

            <!-- URL IMAGEN -->
            <div class="space-y-1">
              <label
                class="text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                URL de la imagen
              </label>
              <UInput
                v-model="producto.prod_imagen"
                placeholder="https://ejemplo.com/imagen.jpg"
              />
            </div>

            <p class="text-[11px] text-gray-500 dark:text-gray-400">
              Pega aquí la URL de la imagen del producto.
            </p>

            <!-- VISTA PREVIA JUSTO DEBAJO DE LA URL -->
            <div class="space-y-2">
              <p
                class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
              >
                Vista previa
              </p>

              <div
                class="rounded-2xl border border-gray-200/80 dark:border-gray-700/80 bg-gray-50/80 dark:bg-gray-900/40 overflow-hidden shadow-sm flex items-center justify-center aspect-[4/3]"
              >
                <template v-if="producto.prod_imagen && !imagenError">
                  <img
                    :src="producto.prod_imagen"
                    alt="Vista previa del producto"
                    class="w-full h-full object-contain"
                    @error="onImageError"
                  />
                </template>

                <div
                  v-else
                  class="flex flex-col items-center justify-center gap-2 p-6 text-center"
                >
                  <UIcon
                    name="i-lucide-image-off"
                    class="w-10 h-10 text-gray-400"
                  />
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    No se pudo mostrar la imagen.<br />
                    Verifica que la URL sea válida.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </form>

        <!-- BOTONES -->
        <div
          class="flex justify-end gap-2 pt-5 mt-6 border-t border-gray-200/80 dark:border-gray-700/80"
        >
          <UButton color="neutral" variant="ghost" @click="isOpen = false">
            Cancelar
          </UButton>

          <UButton
            color="primary"
            :loading="guardando"
            @click="handleGuardarCambios"
          >
            Guardar cambios
          </UButton>
        </div>
      </div>

      <!-- Error sin producto -->
      <UAlert
        v-else
        color="error"
        icon="i-lucide-alert-triangle"
        :title="errorMsg || 'No se pudo cargar el producto'"
      />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { useProductos } from "@/composables/productos/productos";
import type {
  ProductoDTO,
  ProductoPatchDTO,
} from "@/types/productos/productosDTO";

const props = defineProps<{
  open: boolean;
  productoId: number | null;
}>();

const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "saved"): void;
}>();

const isOpen = computed({
  get: () => props.open,
  set: (v) => emit("update:open", v),
});

// 👈 ahora también traemos actualizarProducto
const { obtenerProductoPorId, actualizarProducto } = useProductos();

const loading = ref(false);
const guardando = ref(false); //  estado de guardado

const producto = ref<ProductoDTO | null>(null);
const productoOriginal = ref<ProductoDTO | null>(null);
const errorMsg = ref<string | null>(null);

// Helper para clonar (para no mutar la referencia original)
const cloneProducto = (data: ProductoDTO): ProductoDTO =>
  JSON.parse(JSON.stringify(data));

const imagenError = ref(false);
const onImageError = () => {
  imagenError.value = true;
};

// si cambia la URL de la imagen, reseteamos el estado de error
watch(
  () => producto.value?.prod_imagen,
  () => {
    imagenError.value = false;
  }
);

// Cuando recibimos un ID nuevo → cargamos el producto DESDE API
watch(
  () => props.productoId,
  async (id) => {
    if (!id) return;
    await cargarProducto(id);
  },
  { immediate: true }
);

// Cuando el modal se vuelve a abrir → restauramos los datos originales
watch(
  () => props.open,
  (open) => {
    if (open && productoOriginal.value) {
      producto.value = cloneProducto(productoOriginal.value);
      imagenError.value = false;
      errorMsg.value = null;
    }
  }
);

const cargarProducto = async (id: number) => {
  try {
    loading.value = true;
    errorMsg.value = null;
    imagenError.value = false;

    const data = await obtenerProductoPorId(id);

    // guardamos copia original y copia editable
    productoOriginal.value = cloneProducto(data);
    producto.value = cloneProducto(data);
  } catch (err) {
    errorMsg.value = "No se pudo cargar el producto.";
    console.error(err);
    producto.value = null;
    productoOriginal.value = null;
  } finally {
    loading.value = false;
  }
};

//  PATCH al hacer click en "Guardar cambios"
const handleGuardarCambios = async () => {
  if (!producto.value || !props.productoId) return;

  try {
    guardando.value = true;
    errorMsg.value = null;

    // armamos payload para PATCH (nota: prod_precio → number)
    const payload: ProductoPatchDTO = {
      prod_nombre: producto.value.prod_nombre,
      prod_descripcion: producto.value.prod_descripcion,
      prod_precio: Number(producto.value.prod_precio),
      prod_stock: producto.value.prod_stock,
      prod_imagen: producto.value.prod_imagen,
    };

    const resp = await actualizarProducto(props.productoId, payload);

    // Actualizamos la copia original con lo que devolvió el backend
    productoOriginal.value = cloneProducto({
      ...producto.value,
      prod_precio: resp.prod_precio.toString(), // backend lo manda como number
      prod_estado: resp.prod_estado,
      prod_fecha_registro: resp.prod_fecha_registro,
    });

    // Avisamos al padre que se guardó (para refrescar lista, etc.)
    emit("saved");

    // Cerramos el modal
    isOpen.value = false;
  } catch (err) {
    console.error("Error al guardar cambios del producto:", err);
    errorMsg.value = "No se pudieron guardar los cambios.";
  } finally {
    guardando.value = false;
  }
};
</script>
