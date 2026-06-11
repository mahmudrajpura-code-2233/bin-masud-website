'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import Image from 'next/image';

export default function ShopPage() {
  const [products, setProducts] = useState<Array<{id: string, name: string, price: number, stock: number, category: any}>>([]);
  const [categories, setCategories] = useState<Array<{id: string, name: string}>>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const { addItem } = useCartStore();

  useEffect(() => {
    fetch('/api/products', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data && data.products) {
          setProducts(data.products);
        } else if (Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(err => console.error("Failed to load products", err));

    fetch('/api/categories')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(err => console.error("Failed to load categories", err));
  }, []);

  const filters = ['All', ...categories.map(c => c.name)];

  const handleAddToCart = (product: {id: string, name: string, price: number, stock: number, category: string}, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent routing if we add it later
    if (product.stock === 0) {
      alert(`${product.name} is currently Out of Stock!`);
      return;
    }
    addItem({
      id: String(product.id),
      name: product.name,
      price: product.price || 250,
      size: '12ml',
      quantity: 1
    });
    // Visual feedback
    alert(`Added ${product.name} to your cart!`);
  };

  const filteredProducts = Array.isArray(products) ? products.filter(product => {
    const catName = product.category && typeof product.category === 'object' ? (product.category as any).name : (product.category || 'Premium');
    const matchesFilter = activeFilter === 'All' || catName === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  }) : [];

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const getImageUrl = (categoryObj: any) => {
    const category = categoryObj && typeof categoryObj === 'object' ? categoryObj.name : (categoryObj || 'Premium');
    switch(category) {
      case 'Oud': return '/images/oud.png';
      case 'Musk': return '/images/musk.png';
      case 'Rose': return '/images/rose.png';
      case 'Sandal': return '/images/sandal.png';
      default: return '/images/premium.png';
    }
  };

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-40 -left-40 w-96 h-96 bg-[#ff007f] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-40 -right-40 w-96 h-96 bg-[#00f0ff] rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <Navbar />
      
      {/* Header */}
      <section className="container mx-auto px-6 mb-16 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="font-display font-black text-4xl md:text-6xl lg:text-8xl text-white mb-6 tracking-tighter">THE <span className="text-gradient-neon">COLLECTION</span></h1>
          <p className="text-white/60 tracking-widest uppercase text-xs md:text-sm max-w-2xl mx-auto font-bold">
            Explore {products.length} masterfully crafted attars and designer impressions.
          </p>
        </motion.div>
      </section>

      {/* Smart Search & Filters */}
      <section className="container mx-auto px-6 mb-12 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 glass-panel-glow p-6 rounded-3xl mb-12">
          
          <div className="flex items-center gap-3 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide">
            <Filter size={20} className="text-[#00f0ff] flex-shrink-0 mr-2" />
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`uppercase tracking-widest text-xs px-6 py-3 rounded-full whitespace-nowrap transition-all duration-300 font-bold ${
                  activeFilter === filter 
                    ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                    : 'text-white/60 hover:text-white border border-white/10 hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 flex-shrink-0">
            <input 
              type="text" 
              placeholder="Search by name or note..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-white/10 text-white rounded-full px-6 py-3 pr-12 focus:outline-none focus:border-[#ff007f] focus:ring-1 focus:ring-[#ff007f] transition-all font-medium"
            />
            <Search size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/50" />
          </div>
        </div>

        {/* Typographic Product Grid (No Images) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={product.id} 
              >
                <Link 
                  href={`/shop/${product.id}`}
                  className="group cursor-pointer glass-panel p-0 relative overflow-hidden block h-full flex flex-col"
                >
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ff007f]/0 to-[#00f0ff]/0 group-hover:from-[#ff007f]/10 group-hover:to-[#00f0ff]/10 transition-all duration-500 z-10 pointer-events-none" />
                  
                  {/* Product Image */}
                  <div className="w-full h-64 relative overflow-hidden bg-black/50">
                    <Image 
                      src={product.images?.[0] || getImageUrl(product.category)} 
                      alt={product.name} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                    />
                    {/* Dark gradient overlay so text stands out if we placed text over it, but here text is below */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] to-transparent h-full w-full opacity-60" />
                  </div>

                  <div className="relative z-20 flex flex-col flex-grow justify-between p-6 bg-[#0a0710]">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/40 mb-2 block">
                        NO. {String(product.id).padStart(3, '0')} • {product.category && typeof product.category === 'object' ? (product.category as any).name : (product.category || 'Premium')}
                      </span>
                      <h3 className="font-display font-black text-2xl md:text-3xl text-white mb-4 leading-tight group-hover:text-gradient-neon transition-all duration-300">
                        {product.name}
                      </h3>
                    </div>
                    
                    <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-4">
                      {product.stock === 0 ? (
                        <span className="text-red-500 font-bold text-xs uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded">
                          Out of Stock
                        </span>
                      ) : (
                        <span className="text-white/60 font-medium text-sm group-hover:text-white transition-colors">
                          From ₹{product.price || 250}
                        </span>
                      )}
                      <button 
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={product.stock === 0}
                        className={`h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          product.stock === 0 
                            ? 'bg-red-500/20 text-red-500 cursor-not-allowed opacity-50' 
                            : 'bg-white/5 group-hover:bg-[#ff007f] group-hover:text-white'
                        }`}
                        title={product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="font-display font-bold text-2xl text-white/40">No attars found.</h3>
          </div>
        )}

        {filteredProducts.length > visibleCount && (
          <div className="text-center mt-12">
            <button 
              onClick={() => setVisibleCount(v => v + 24)}
              className="btn-neon"
            >
              Load More
            </button>
          </div>
        )}

      </section>
    </div>
  );
}
