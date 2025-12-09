<template>
  <div class="min-h-screen px-4 py-8 bg-gray-50 dark:bg-gray-900">
    <div class="max-w-[1000px] mx-auto space-y-6">
      <nav class="text-sm text-gray-500 dark:text-gray-400 mb-2">
        <span class="hover:underline cursor-pointer">Tu cuenta</span>
        <span class="mx-2">›</span>
        <span class="text-emerald-600 dark:text-emerald-400 font-medium"
          >Tus pedidos</span
        >
      </nav>

      <div
        class="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <h1 class="text-3xl font-semibold text-gray-900 dark:text-gray-100">
          Tus pedidos
        </h1>

        <div class="flex items-center gap-2 w-full md:w-auto">
          <UInput
            v-model="searchInput"
            icon="i-lucide-search"
            placeholder="Buscar todos los pedidos"
            class="w-full md:w-80"
            :ui="{ trailingIcon: 'pointer-events-none' }"
            @keyup.enter="aplicarBusqueda"
          />

          <UButton
            color="neutral"
            variant="solid"
            class="bg-gray-800 text-white dark:bg-gray-700 hover:bg-gray-700"
            @click="aplicarBusqueda"
          >
            Buscar pedidos
          </UButton>
        </div>
      </div>

      <div class="border-b border-gray-200 dark:border-gray-800">
        <nav class="flex gap-6 -mb-px overflow-x-auto">
          <button
            v-for="tab in tabs"
            :key="tab"
            class="pb-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2"
            :class="[
              activeTab === tab
                ? 'border-emerald-500 text-gray-900 dark:text-white'
                : 'border-transparent text-blue-600 dark:text-blue-400 hover:text-blue-800 hover:underline hover:decoration-blue-600',
            ]"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>
        </nav>
      </div>

      <div
        class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
      >
        <span class="font-bold">{{ pedidos.length }} pedidos</span>
        <span>realizados en</span>
        <USelect
          v-model="filtroTiempo"
          :items="itemsFiltroTiempo"
          class="w-48"
        />
      </div>

      <!-- 🔹 Caso 1: búsqueda sin resultados -->
      <div
        v-if="pedidos.length === 0 && searchQuery"
        class="border border-gray-200 dark:border-gray-800 rounded-lg p-8 bg-white dark:bg-gray-900 shadow-sm mt-4"
      >
        <h2
          class="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4"
        >
          Resultados de la búsqueda
        </h2>

        <p class="font-semibold text-gray-900 dark:text-gray-100">
          No se encontraron resultados. Intenta con otra búsqueda.
        </p>

        <p class="text-sm text-gray-700 dark:text-gray-300 mt-2">
          Se puede buscar por título de producto, número de pedido, dirección o
          destinatario.
        </p>
      </div>

      <!-- 🔹 Caso 2: no hay pedidos en ese rango de tiempo -->
      <div
        v-else-if="pedidos.length === 0"
        class="border border-gray-200 dark:border-gray-800 rounded-lg p-8 text-center bg-white dark:bg-gray-900 shadow-sm mt-4"
      >
        <p class="text-gray-700 dark:text-gray-300 mb-2">
          Parece que no has realizado ningún pedido durante:
          <span class="font-semibold">{{ filtroTiempo }}</span>
        </p>
        <p>
          <NuxtLink
            to="/productos"
            class="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Ver pedidos en 2025
          </NuxtLink>
          o sigue comprando en la
          <NuxtLink
            to="/productos"
            class="text-blue-600 dark:text-blue-400 hover:underline"
          >
            tienda principal </NuxtLink
          >.
        </p>
      </div>

      <div v-else class="space-y-6 mt-4">
        <div
          v-for="pedido in pedidos"
          :key="pedido.id"
          class="border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 overflow-hidden"
        >
          <div
            class="bg-gray-100 dark:bg-gray-800 p-4 flex flex-wrap gap-y-4 justify-between text-sm text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700"
          >
            <div class="flex gap-8">
              <div>
                <span class="block text-xs uppercase font-bold"
                  >Pedido realizado</span
                >
                <span class="text-gray-900 dark:text-white">{{
                  pedido.fecha
                }}</span>
              </div>
              <div>
                <span class="block text-xs uppercase font-bold">Total</span>
                <span class="text-gray-900 dark:text-white"
                  >$ {{ pedido.total }}</span
                >
              </div>
              <div>
                <span class="block text-xs uppercase font-bold">Enviar a</span>
                <span
                  class="text-blue-600 dark:text-blue-400 group cursor-pointer relative"
                >
                  {{ pedido.cliente }}
                  <i class="i-lucide-chevron-down w-3 h-3 inline-block"></i>
                </span>
              </div>
            </div>

            <div class="text-right">
              <span class="block text-xs uppercase font-bold"
                >Pedido n.º {{ pedido.codigo }}</span
              >
              <div class="flex gap-4 mt-1 text-blue-600 dark:text-blue-400">
                <button class="hover:underline">Ver detalles del pedido</button>
                <span class="text-gray-300">|</span>
                <button class="hover:underline">Factura</button>
              </div>
            </div>
          </div>

          <div class="p-6 flex flex-col sm:flex-row gap-6">
            <div class="flex-1">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Entregado el {{ pedido.fechaEntrega }}
              </h3>

              <!-- 👇 AHORA LISTA TODOS LOS PRODUCTOS DE LA ORDEN -->
              <div class="space-y-4 mt-4">
                <div
                  v-for="item in pedido.items"
                  :key="item.id"
                  class="flex gap-4"
                >
                  <div
                    class="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden flex items-center justify-center"
                  >
                    <img
                      v-if="item.imagen"
                      :src="item.imagen"
                      :alt="item.nombre"
                      class="w-full h-full object-cover"
                    />
                    <i
                      v-else
                      class="i-lucide-package text-gray-400 text-3xl"
                    ></i>
                  </div>

                  <div class="flex-1">
                    <p
                      class="text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                    >
                      {{ item.nombre }}
                    </p>

                    <p class="text-xs text-gray-500 mt-1">
                      Cantidad: {{ item.cantidad }}
                    </p>

                    <p class="text-xs text-gray-500">
                      Subtotal: $ {{ item.subtotal }}
                    </p>

                    <UButton
                      size="xs"
                      color="primary"
                      variant="soft"
                      class="mt-2"
                    >
                      Comprar de nuevo
                    </UButton>
                  </div>
                </div>
              </div>
            </div>

            <div class="sm:w-64 space-y-3 pt-2">
              <!-- botones de la derecha igual que antes -->
              <UButton
                block
                :to="`/ordenes/rastrear-orden?id=${pedido.id}`"
                color="secondary"
                variant="solid"
                class="shadow-sm"
              >
                Rastrear paquete
              </UButton>

              <UButton
                block
                color="neutral"
                variant="solid"
                class="bg-white text-gray-800 shadow-sm border border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
              >
                Devolver o reemplazar productos
              </UButton>

              <UButton
                block
                color="neutral"
                variant="solid"
                class="bg-white text-gray-800 shadow-sm border border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
              >
                Evaluar el producto
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useAsyncData } from "#app";
import { useLoginStore } from "@/stores/login";
import { useOrdenesUsuarios } from "@/composables/ordenes/ordenesUsuarios";
import type { OrdenesUsuarioResponseDTO } from "@/types/ordenes/ordenesUsuarioDTO";
const loginStore = useLoginStore();
const usuId = computed(() => loginStore.usuario?.usu_id);

const { obtenerOrdenesPorUsuario } = useOrdenesUsuarios();
const { data: ordenes } = await useAsyncData<OrdenesUsuarioResponseDTO | null>(
  `ordenes-usuario-${usuId.value}`,
  async () => {
    if (!usuId.value) return null;
    return await obtenerOrdenesPorUsuario(usuId.value);
  }
);

// --- ESTADOS DE UI ---
const searchInput = ref(""); // lo que el usuario escribe
const searchQuery = ref(""); // lo que realmente se usa para filtrar
const aplicarBusqueda = () => {
  searchQuery.value = searchInput.value.trim();
};

const filtroTiempo = ref("Últimos 3 meses");

const itemsFiltroTiempo = [
  "Últimos 30 días",
  "Últimos 3 meses",
  "2025",
  "2024",
  "2023",
  "2022",
];

const activeTab = ref("Pedidos");
const tabs = ["Pedidos", "Comprar de nuevo", "Pendiente de envío"];

const pedidos = computed(() => {
  if (!ordenes.value) return [];

  const ahora = new Date();
  let filtradas = ordenes.value.slice();

  //  1) FILTRO POR TIEMPO
  filtradas = filtradas.filter((ord) => {
    const fechaOrd = new Date(ord.ord_fecha);

    switch (filtroTiempo.value) {
      case "Últimos 30 días": {
        const limite = new Date();
        limite.setDate(ahora.getDate() - 30);
        return fechaOrd >= limite;
      }
      case "Últimos 3 meses": {
        const limite = new Date();
        limite.setMonth(ahora.getMonth() - 3);
        return fechaOrd >= limite;
      }
      case "2025":
      case "2024":
      case "2023":
      case "2022": {
        const year = Number(filtroTiempo.value);
        return fechaOrd.getFullYear() === year;
      }
      default:
        return true;
    }
  });

  //  2) FILTRO POR TEXTO (BUSCADOR)
  const q = searchQuery.value.trim().toLowerCase();
  if (q) {
    filtradas = filtradas.filter((ord) => {
      const cliente =
        `${ord.usuario.usu_nombre} ${ord.usuario.usu_apellido}`.toLowerCase();
      const codigo = String(ord.ord_id);
      const primerItem = ord.carrito.items[0];
      const productoPrincipal =
        primerItem?.producto.prod_nombre?.toLowerCase() ?? "";

      return (
        cliente.includes(q) ||
        codigo.includes(q) ||
        productoPrincipal.includes(q)
      );
    });
  }

  //  3) MAPEAMOS AL FORMATO QUE USA EL TEMPLATE
  return filtradas.map((ord) => {
    const primerItem = ord.carrito.items[0];

    return {
      id: ord.ord_id,
      fecha: new Date(ord.ord_fecha).toLocaleDateString("es-EC", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      total: Number(ord.ord_total).toFixed(2),
      cliente: `${ord.usuario.usu_nombre} ${ord.usuario.usu_apellido}`,
      codigo: ord.ord_id.toString(),
      fechaEntrega: "En camino",
      // 👇 dejamos estos si quieres seguir usando el "principal"
      productoPrincipal:
        primerItem?.producto.prod_nombre ?? "Productos del pedido",
      itemsCount: ord.carrito.items.length,
      imagenPrincipal: primerItem?.producto.prod_imagen ?? null,

      // 👇 NUEVO: todos los items de la orden ya mapeados
      items: ord.carrito.items.map((item) => ({
        id: item.item_id,
        nombre: item.producto.prod_nombre,
        imagen: item.producto.prod_imagen,
        cantidad: item.item_cantidad,
        precioUnitario: Number(item.item_precio).toFixed(2),
        subtotal: Number(item.item_subtotal).toFixed(2),
      })),
    };
  });
});
</script>
