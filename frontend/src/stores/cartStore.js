import { create } from 'zustand';
import api from '../lib/api';
import toast from 'react-hot-toast';

const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  loading: false,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await api.get('/cart');
      const { items, total } = res.data.data;
      set({ items, total, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addItem: async (productId, quantity = 1) => {
    try {
      await api.post('/cart', { productId, quantity });
      toast.success('Ditambahkan ke keranjang');
      get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menambahkan ke keranjang');
    }
  },

  updateItem: async (productId, quantity) => {
    try {
      await api.put(`/cart/${productId}`, { quantity });
      get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal update keranjang');
    }
  },

  removeItem: async (productId) => {
    try {
      await api.delete(`/cart/${productId}`);
      toast.success('Item dihapus dari keranjang');
      get().fetchCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus item');
    }
  },

  clearCart: async () => {
    try {
      await api.delete('/cart');
      set({ items: [], total: 0 });
    } catch (error) {
      toast.error('Gagal mengosongkan keranjang');
    }
  },

  getCartCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));

export default useCartStore;
