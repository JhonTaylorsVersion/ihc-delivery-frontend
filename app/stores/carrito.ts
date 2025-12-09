import { defineStore } from "pinia";

export const useCarritoStore = defineStore("carrito", {
  state: () => ({
    totalItems: 0, // contador global
  }),

  actions: {
    incrementar(cantidad = 1) {
      this.totalItems += cantidad;
    },
  },
});
