import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string; // Product ID
  name: string;
  price: number;
  size: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  discount: number;
  shipping: number;
  couponCode: string | null;
  addItem: (item: CartItem) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  applyCoupon: (code: string, discountAmount: number) => void;
  setShipping: (fee: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      discount: 0,
      shipping: 0,
      couponCode: null,
      addItem: (item) => set((state) => {
        const existing = state.items.find((i) => i.id === item.id && i.size === item.size);
        if (existing) {
          return {
            items: state.items.map((i) => 
              i.id === item.id && i.size === item.size
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            )
          };
        }
        return { items: [...state.items, item] };
      }),
      removeItem: (id, size) => set((state) => ({
        items: state.items.filter((i) => !(i.id === id && i.size === size))
      })),
      updateQuantity: (id, size, quantity) => set((state) => ({
        items: state.items.map((i) => 
          i.id === id && i.size === size ? { ...i, quantity } : i
        )
      })),
      applyCoupon: (code, discountAmount) => set({ couponCode: code, discount: discountAmount }),
      setShipping: (fee) => set({ shipping: fee }),
      clearCart: () => set({ items: [], discount: 0, couponCode: null, shipping: 0 }),
      getSubtotal: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
      getTotal: () => {
        const subtotal = get().items.reduce((total, item) => total + item.price * item.quantity, 0);
        return Math.max(0, subtotal - get().discount) + get().shipping;
      }
    }),
    {
      name: 'binmasud-cart'
    }
  )
);
