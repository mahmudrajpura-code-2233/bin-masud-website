'use client';

import React from 'react';
import Navbar from '@/components/ui/Navbar';
import { useCartStore } from '@/store/cartStore';
import { Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
  const subtotal = getTotal();

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative text-white">
      <Navbar />
      
      <div className="absolute top-40 -left-40 w-96 h-96 bg-[#ff007f] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-40 -right-40 w-96 h-96 bg-[#00f0ff] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        {items.length === 0 ? (
          <div className="bg-black/20 p-16 text-center rounded-3xl border border-white/5">
            <h2 className="text-2xl text-white/50 font-bold mb-6">Your cart is empty.</h2>
            <Link href="/shop" className="btn-neon inline-block">Explore the Collection</Link>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="font-display font-black text-4xl mb-2 tracking-tighter">YOUR <span className="text-gradient-neon">CART</span></h1>
                <p className="text-white/50 text-sm tracking-widest uppercase">{items.length} items</p>
              </div>
              <button onClick={clearCart} className="text-xs uppercase tracking-widest text-[#ff007f] hover:text-white font-bold transition-colors">
                Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="bg-black/20 p-6 rounded-3xl flex items-center justify-between border border-white/5">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-black/40 rounded-2xl flex items-center justify-center border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff007f] to-[#00f0ff] opacity-50 blur-sm" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p className="text-white/50 text-sm">{item.size}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-3 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                        <button onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))} className="text-white/50 hover:text-white p-1">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="text-white/50 hover:text-white p-1">
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <div className="text-right w-20">
                        <span className="font-bold">₹{item.price * item.quantity}</span>
                      </div>

                      <button onClick={() => removeItem(item.id, item.size)} className="text-white/20 hover:text-[#ff007f] transition-colors p-2">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-black/20 border border-white/5 p-8 rounded-3xl sticky top-32">
                  <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                  
                  <div className="space-y-4 border-b border-white/10 pb-6 mb-6">
                    <div className="flex justify-between text-white/70">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-white/70">
                      <span>Shipping</span>
                      <span className="text-[#00f0ff] uppercase tracking-widest text-[10px] font-bold mt-1">Calculated at checkout</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end mb-8">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-3xl font-black text-gradient-neon">₹{subtotal}</span>
                  </div>

                  <Link href="/checkout" className="btn-neon w-full flex items-center justify-center gap-2">
                    Proceed to Checkout <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
