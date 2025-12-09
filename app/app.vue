<script setup lang="ts">
import { useCarritoStore } from "@/stores/carrito";
import { useLoginStore } from "@/stores/login";
import { useCarritoProductos } from "@/composables/carrito/carritoProductos";

// --- LÓGICA DE PERSISTENCIA (COOKIES) ---
// Usamos una cookie para que el contador persista al recargar y esté disponible en el SSR
const cookieTotal = useCookie<number>("total_carrito", { default: () => 0 });
const carritoStore = useCarritoStore();

// 1. Inicializamos el store con el valor de la cookie inmediatamente
// Esto hace que el número aparezca renderizado desde el servidor.
carritoStore.totalItems = cookieTotal.value;

// 2. Observamos cambios en el store para actualizar la cookie automáticamente
watch(
  () => carritoStore.totalItems,
  (nuevoValor) => {
    cookieTotal.value = nuevoValor;
  }
);

// --- LÓGICA DE CARGA DE DATOS ---
const { obtenerCarritoPorUsuario } = useCarritoProductos();
const loginStore = useLoginStore();
const usuId = computed(() => loginStore.usuario?.usu_id);

const cargarCarrito = async (id: number) => {
  try {
    const carrito = await obtenerCarritoPorUsuario(id);

    // Al actualizar el store aquí, el 'watch' de arriba actualizará la cookie
    carritoStore.totalItems = carrito.items.reduce(
      (acc, item) => acc + item.item_cantidad,
      0
    );
  } catch (error) {
    console.error("Error cargando carrito:", error);
  }
};

onMounted(async () => {
  if (usuId.value) {
    await cargarCarrito(usuId.value);
  }
});

watch(usuId, async (nuevo) => {
  if (nuevo) {
    await cargarCarrito(nuevo);
  }
});
const onLogout = () => {
  console.log("cerrar sesión...");
};

// --- SEO Y META ---
useHead({
  meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
  link: [{ rel: "icon", href: "/favicon.ico" }],
  htmlAttrs: {
    lang: "en",
  },
});

const title = "Aplicación de Pedidos";
const description =
  "A production-ready starter template powered by Nuxt UI. Build beautiful, accessible, and performant applications in minutes, not hours.";

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: "https://ui.nuxt.com/assets/templates/nuxt/starter-light.png",
  twitterImage: "https://ui.nuxt.com/assets/templates/nuxt/starter-light.png",
  twitterCard: "summary_large_image",
});
</script>
<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink
          to="/productos"
          class="text-lg font-semibold text-gray-900 dark:text-gray-100 no-underline hover:no-underline"
        >
          Aplicación de <span style="color: var(--ui-primary)">Pedidos</span>
        </NuxtLink>
      </template>

      <template #right>
        <UColorModeButton />

        <!-- Contenedor SOLO para el carrito -->
        <div class="relative">
          <UButton
            icon="i-lucide-shopping-cart"
            aria-label="Carrito de compras"
            color="neutral"
            variant="ghost"
            @click="navigateTo(`/carritoProductos?usuId=${usuId}`)"
          />

          <span
            class="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded-full leading-none transition transform duration-150"
            :class="
              carritoStore.totalItems > 0
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-75 pointer-events-none'
            "
          >
            {{ carritoStore.totalItems }}
          </span>
        </div>

        <UButton
          icon="i-lucide-receipt"
          aria-label="Mis órdenes"
          color="neutral"
          variant="ghost"
          @click="navigateTo('/ordenes')"
        />

        <UButton
          icon="i-lucide-log-out"
          aria-label="Cerrar sesión"
          color="neutral"
          variant="ghost"
          @click="onLogout"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>
  </UApp>
</template>
