// redux/CartSlice.jsx
import { createSlice } from "@reduxjs/toolkit";

/**
 * Estructura esperada por item:
 * { id, name, price, img, quantity, stock }
 */

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Agrega un ítem al carrito (o incrementa su cantidad si ya existe).
    addItem: (state, action) => {
      const payload = action.payload; // { id, name, price, img, stock? }
      const existing = state.items.find((i) => i.id === payload.id);
      const stock = payload.stock ?? Infinity;

      if (existing) {
        const maxStock = existing.stock ?? stock;
        if (existing.quantity < maxStock) {
          existing.quantity += 1;
        }
        // Si ya está al máximo stock, no aumenta (opcionalmente podrías lanzar un toast/alert en la UI).
      } else {
        state.items.push({
          id: payload.id,
          name: payload.name,
          price: payload.price,
          img: payload.img,
          stock,
          quantity: 1,
        });
      }
    },

    // Elimina un ítem por id (puede recibir id directo o { id }).
    removeItem: (state, action) => {
      const id =
        typeof action.payload === "object" ? action.payload.id : action.payload;
      state.items = state.items.filter((i) => i.id !== id);
    },

    // Actualiza la cantidad de un ítem. Si quantity <= 0, lo elimina.
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload; // { id, quantity }
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      const max = item.stock ?? Infinity;
      const nextQty = Math.max(0, Math.min(quantity, max));

      if (nextQty === 0) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        item.quantity = nextQty;
      }
    },
  },
});

// Selectores útiles
export const selectItems = (state) => state.cart.items;
export const selectTotalItems = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotalPrice = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
