'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import SmartSearch from './SmartSearch';
import CartSidebar from './CartSidebar';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = useCartStore();
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-6 py-4`}
    >
      <div className={`mx-auto max-w-7xl transition-all duration-500 rounded-full flex justify-between items-center px-6 md:px-8 py-4 ${
        isScrolled ? 'glass-panel-glow' : 'bg-transparent'
      }`}>
        
        {/* Logo */}
          <Link href="/" className="font-display font-black text-2xl tracking-tighter text-white flex items-center relative z-10 w-[80px] h-[30px] md:w-[120px] md:h-[40px]">
            <Image 
              src="/images/logo_transparent.png" 
              alt="Bin Masud" 
              fill
              className="object-contain object-left" 
              priority
            />
          </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/shop" className="text-sm font-bold uppercase tracking-widest text-white/80 hover:text-white hover:text-gradient-neon transition-colors">Collections</Link>
          <Link href="/fragrance-finder" className="text-sm font-bold uppercase tracking-widest text-white/80 hover:text-white hover:text-gradient-neon transition-colors">AI Finder</Link>
          <Link href="/lab" className="text-sm font-bold uppercase tracking-widest text-white/80 hover:text-white hover:text-gradient-neon transition-colors">Lab</Link>
        </nav>

        {/* Icons */}
        <div className="hidden md:flex items-center space-x-6">
          <button onClick={() => setIsSearchOpen(true)} className="text-white/80 hover:text-[#00f0ff] transition-colors">
            <Search size={22} />
          </button>
          <Link href={isAuthenticated ? "/profile" : "/login"} className="text-white/80 hover:text-[#ff007f] transition-colors">
            <User size={22} />
          </Link>
          <button onClick={() => setIsCartOpen(true)} className="text-white/80 hover:text-[#ff5e00] transition-colors relative block">
            <ShoppingBag size={22} />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#ff007f] to-[#b000ff] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(255,0,127,0.8)]">
                {items.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white hover:text-[#00f0ff] transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="md:hidden absolute top-full mt-4 left-6 right-6 glass-panel-glow rounded-3xl flex flex-col items-center justify-center p-8 space-y-6"
          >
            <Link href="/shop" className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
            <Link href="/fragrance-finder" className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon" onClick={() => setIsMobileMenuOpen(false)}>AI Finder</Link>
            <Link href="/lab" className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon" onClick={() => setIsMobileMenuOpen(false)}>Lab</Link>
            <Link href={isAuthenticated ? "/profile" : "/login"} className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon" onClick={() => setIsMobileMenuOpen(false)}>My Account</Link>
            <button onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(true); }} className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon">Search</button>
            <button onClick={() => { setIsMobileMenuOpen(false); setIsCartOpen(true); }} className="text-xl font-display font-black text-white uppercase tracking-widest hover:text-gradient-neon">Cart</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Modals */}
      <SmartSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </motion.header>
  );
}
