import { configureStore, createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalQuantity: 0, totalPrice: 0 },
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (!existing) state.items.push({ ...action.payload, quantity: 1 });
      state.totalQuantity++;
      state.totalPrice += action.payload.price;
    },
    increaseItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      item.quantity++;
      state.totalQuantity++;
      state.totalPrice += item.price;
    },
    decreaseItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item.quantity > 1) {
        item.quantity--;
        state.totalQuantity--;
        state.totalPrice -= item.price;
      }
    },
    removeItem: (state, action) => {
      const index = state.items.findIndex(i => i.id === action.payload);
      if (index !== -1) {
        state.totalQuantity -= state.items[index].quantity;
        state.totalPrice -= state.items[index].quantity * state.items[index].price;
        state.items.splice(index, 1);
      }
    }
  }
});

export const { addItem, increaseItem, decreaseItem, removeItem } = cartSlice.actions;

const store = configureStore({ reducer: { cart: cartSlice.reducer } });
export default store;
