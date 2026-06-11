'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function SmartSearch({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Array<{id:string, name:string, category:string, price:number, stock:number}>>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      fetch('/api/products', { cache: 'no-store' })
        .then(res => res.json())
        .then(data => {
          if (data && data.products) {
            setProducts(data.products);
          } else if (Array.isArray(data)) {
            setProducts(data);
          }
        })
        .catch(() => setProducts([]));
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const results = query.trim().length > 1 && Array.isArray(products)
    ? products.filter(p => {
        const catName = typeof p.category === 'string' ? p.category : p.category?.name || '';
        return (p.name?.toLowerCase() || '').includes(query.toLowerCase()) || 
               (catName?.toLowerCase() || '').includes(query.toLowerCase());
      }).slice(0, 5)
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md h-screen" onClick={onClose} />
          
          <div className="relative max-w-3xl mx-auto w-full z-10">
            <div className="bg-[#0a0710] border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center p-4 border-b border-white/10 relative">
                <Search className="text-[#00f0ff] ml-2" size={24} />
                <input 
                  ref={inputRef}
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search attars, notes, categories..."
                  className="w-full bg-transparent border-none text-white text-xl px-4 py-2 outline-none font-display placeholder:text-white/30"
                />
                <button onClick={onClose} className="p-2 text-white/50 hover:text-[#ff007f] transition-colors">
                  <X size={24} />
                </button>
              </div>

              {/* Results */}
              {results.length > 0 && (
                <div className="max-h-[60vh] overflow-y-auto">
                  {results.map((product) => (
                    <div 
                      key={product.id}
                      onClick={() => {
                        onClose();
                        router.push('/shop'); // Or specific product page
                      }}
                      className="flex items-center gap-4 p-4 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff007f]/20 to-[#00f0ff]/20 flex items-center justify-center border border-white/10 group-hover:border-[#00f0ff] transition-colors">
                        <span className="text-white/50 text-[10px]">BIN</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white text-lg group-hover:text-gradient-neon transition-all">{product.name}</h4>
                        <span className="text-[#b000ff] text-xs font-bold uppercase tracking-widest">{typeof product.category === 'string' ? product.category : product.category?.name || 'Premium'}</span>
                      </div>
                      <div className="text-right">
                        {product.stock === 0 ? (
                          <span className="font-bold text-red-500 text-xs uppercase tracking-widest">Out of Stock</span>
                        ) : (
                          <span className="font-bold text-white">₹{product.price}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {query.length > 1 && results.length === 0 && (
                <div className="p-8 text-center text-white/50 font-bold">
                  No attars found for &quot;{query}&quot;
                </div>
              )}
              
              {!query && (
                <div className="p-6 text-center text-white/30 text-sm uppercase tracking-widest font-bold">
                  Start typing to explore our collection...
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
