<template>
  <UModal
    v-model:open="isOpen"
    title="Agregar producto"
    description="Completa la información para registrar un nuevo producto."
    :scrollable="true"
    :ui="{ footer: 'justify-end' }"
  >
    <template #body>
      <!-- más espacio entre filas -->
      <form class="space-y-5 pt-2" @submit.prevent="onSubmit">
        <UAlert
          v-if="errorMsg"
          color="error"
          icon="i-lucide-alert-triangle"
          :title="errorMsg"
        />

        <!-- Nombre -->
        <div class="space-y-2">
          <label
            class="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Nombre
          </label>
          <UInput
            v-model="form.prod_nombre"
            placeholder="Ej. Mouse Gamer RGB"
            required
          />
        </div>

        <!-- Descripción -->
        <div class="space-y-2">
          <label
            class="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Descripción
          </label>
          <UTextarea
            v-model="form.prod_descripcion"
            placeholder="Describe el producto..."
            :rows="3"
            class="min-h-[96px]"
            required
          />
        </div>

        <!-- Precio y stock -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="space-y-2">
            <label
              class="block text-sm font-medium text-gray-800 dark:text-gray-200"
            >
              Precio ($)
            </label>
            <UInput
              v-model.number="form.prod_precio"
              type="number"
              min="0"
              step="0.01"
              placeholder="29.99"
              required
            />
          </div>

          <div class="space-y-2">
            <label
              class="block text-sm font-medium text-gray-800 dark:text-gray-200"
            >
              Stock
            </label>
            <UInput
              v-model.number="form.prod_stock"
              type="number"
              min="0"
              step="1"
              placeholder="150"
              required
            />
          </div>
        </div>

        <!-- Imagen (URL) -->
        <div class="space-y-2">
          <label
            class="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            URL de imagen (opcional)
          </label>
          <UInput
            v-model="form.prod_imagen"
            placeholder="https://ejemplo.com/imagen.png"
          />
          <p class="mt-1 text-xs text-gray-500">
            Puedes dejarlo vacío si no tienes una imagen aún.
          </p>
        </div>

        <!-- Botones -->
        <div class="flex justify-end gap-2 pt-6">
          <UButton
            type="button"
            color="neutral"
            variant="ghost"
            :disabled="loading"
            @click="isOpen = false"
          >
            Cancelar
          </UButton>

          <UButton type="submit" :loading="loading"> Guardar producto </UButton>
        </div>
      </form>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { useProductos } from "@/composables/productos/productos";
import type {
  ProductoPostDTO,
  ProductoPostResponse,
} from "@/types/productos/productosDTO";

/**
 * Props:
 *  - open: controlado desde el padre con v-model:open
 */
const props = defineProps<{
  open: boolean;
}>();

/**
 * Emits:
 *  - update:open -> para el v-model
 *  - saved -> cuando se crea el producto correctamente
 */
const emit = defineEmits<{
  (e: "update:open", value: boolean): void;
  (e: "saved", value: ProductoPostResponse): void;
}>();

// v-model:open interno enlazado al padre
const isOpen = computed({
  get: () => props.open,
  set: (value: boolean) => emit("update:open", value),
});

const { crearProducto } = useProductos();

const loading = ref(false);
const errorMsg = ref<string | null>(null);

// Estado del formulario
const form = reactive<ProductoPostDTO>({
  prod_nombre: "",
  prod_descripcion: "",
  prod_precio: 0,
  prod_stock: 0,
  prod_imagen: "",
});

const resetForm = () => {
  form.prod_nombre = "";
  form.prod_descripcion = "";
  form.prod_precio = 0;
  form.prod_stock = 0;
  form.prod_imagen = "";
};

const onSubmit = async () => {
  errorMsg.value = null;
  loading.value = true;

  try {
    // Validación básica rápida
    if (!form.prod_nombre || !form.prod_descripcion) {
      errorMsg.value = "Nombre y descripción son obligatorios.";
      loading.value = false;
      return;
    }

    if (form.prod_precio <= 0) {
      errorMsg.value = "El precio debe ser mayor a 0.";
      loading.value = false;
      return;
    }

    if (form.prod_stock < 0) {
      errorMsg.value = "El stock no puede ser negativo.";
      loading.value = false;
      return;
    }

    const response = await crearProducto({ ...form });

    // Emitir al padre que se guardó correctamente
    emit("saved", response);

    // Cerrar modal y limpiar
    resetForm();
    isOpen.value = false;
  } catch (err: any) {
    console.error("Error al crear producto:", err);
    errorMsg.value =
      err?.data?.message ||
      err?.message ||
      "Ocurrió un error al crear el producto.";
  } finally {
    loading.value = false;
  }
};
</script>
