'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, removeItem, updateQuantity, getTotal } = useCartStore();
  const router = useRouter();

  const handleCheckout = () => {
    onClose();
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0710] border-l border-white/10 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-display font-black text-2xl tracking-tighter text-white">YOUR <span className="text-gradient-neon">CART</span></h2>
              <button onClick={onClose} className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-white/50">
                  <div className="w-24 h-24 mb-4 rounded-full bg-white/5 flex items-center justify-center">
                    <span className="text-4xl">🛒</span>
                  </div>
                  <p className="font-bold">Your cart is empty</p>
                  <button onClick={onClose} className="text-[#00f0ff] uppercase tracking-widest text-xs font-bold mt-4">Continue Shopping</button>
                </div>
              ) : (
                items.map(item => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="w-20 h-20 bg-black rounded-xl flex items-center justify-center relative overflow-hidden">
                      {/* Placeholder for image */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#ff007f]/20 to-[#00f0ff]/20" />
                      <span className="text-white/30 text-xs font-bold">BIN MASUD</span>
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-white text-lg leading-tight">{item.name}</h3>
                          <p className="text-white/50 text-xs mt-1 uppercase tracking-widest">{item.size}</p>
                        </div>
                        <button 
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-white/30 hover:text-[#ff007f] transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-3 bg-black rounded-full px-2 py-1 border border-white/10">
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white"
                          >-</button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white"
                          >+</button>
                        </div>
                        <span className="font-black text-[#00f0ff]">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/50">
                <div className="flex justify-between items-center mb-4 text-white">
                  <span className="text-white/50 uppercase tracking-widest text-sm font-bold">Subtotal</span>
                  <span className="text-2xl font-black">₹{getTotal()}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="btn-neon w-full flex justify-center items-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
