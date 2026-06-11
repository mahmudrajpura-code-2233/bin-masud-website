'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, MessageCircle, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site';

export default function Footer() {
  return (
    <footer className="relative bg-[#010005] border-t border-white/10 pt-32 pb-10 overflow-hidden">
      
      {/* Cinematic 3D Background Glows */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[500px] bg-gradient-to-t from-[#ff007f]/20 via-[#00f0ff]/10 to-transparent blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#b000ff]/20 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#00f0ff]/20 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Cyberpunk Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_100%,#000_10%,transparent_100%)] pointer-events-none z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-4">
            <Link href="/" className="inline-block mb-8 group">
              <span className="font-display font-black text-4xl tracking-tighter text-white group-hover:text-gradient-neon transition-all duration-500 block">BIN MASUD</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#00f0ff] font-bold">The Alchemy of Attar</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-sm font-medium">
              {siteConfig.footerDescription}
            </p>
            
            {/* 3D Floating Social Icons */}
            <div className="flex gap-4">
              {[Globe, MessageCircle, Share2].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#" 
                  whileHover={{ y: -5, scale: 1.1, rotateX: 10, rotateY: 10 }}
                  className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-black hover:border-[#ff007f]/50 transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ff007f] to-[#00f0ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Icon size={20} className="relative z-10" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-white font-black tracking-widest uppercase text-sm mb-8 border-l-2 border-[#00f0ff] pl-3">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/shop" className="text-white/50 hover:text-white hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">The Collection</Link></li>
              <li><Link href="/fragrance-finder" className="text-white/50 hover:text-[#00f0ff] hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">AI Scent Finder</Link></li>
              <li><Link href="/story" className="text-white/50 hover:text-[#ff007f] hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">Our Heritage</Link></li>
              <li><Link href="/bespoke" className="text-white/50 hover:text-[#b000ff] hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">Bespoke Orders</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-white font-black tracking-widest uppercase text-sm mb-8 border-l-2 border-[#ff007f] pl-3">Support</h4>
            <ul className="space-y-4">
              <li><Link href="/faq" className="text-white/50 hover:text-white hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">Shipping & FAQ</Link></li>
              <li><Link href="/returns" className="text-white/50 hover:text-white hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">Returns</Link></li>
              <li><Link href="/terms" className="text-white/50 hover:text-white hover:translate-x-2 inline-block text-sm font-bold tracking-wider uppercase transition-all duration-300">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-white font-black tracking-widest uppercase text-sm mb-8 border-l-2 border-[#b000ff] pl-3">Visit Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-white/50 text-sm font-medium group">
                <div className="w-8 h-8 rounded-full bg-[#00f0ff]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00f0ff]/30 transition-colors">
                  <MapPin size={14} className="text-[#00f0ff]" />
                </div>
                <span className="mt-1 whitespace-pre-wrap">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-4 text-white/50 text-sm font-medium group">
                <div className="w-8 h-8 rounded-full bg-[#ff007f]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ff007f]/30 transition-colors">
                  <Phone size={14} className="text-[#ff007f]" />
                </div>
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-4 text-white/50 text-sm font-medium group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
                  <Mail size={14} className="text-white/80" />
                </div>
                <span>{siteConfig.email}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Massive 3D Footer Typography */}
        <div className="w-full relative mt-20 perspective-1000">
          <motion.div 
            initial={{ rotateX: 20, opacity: 0, y: 50 }}
            whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center relative z-10"
          >
            <h1 className="font-display font-black text-[14vw] leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/5 to-transparent drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] select-none">
              BIN MASUD
            </h1>
          </motion.div>
          
          <div className="absolute bottom-6 left-0 w-full flex flex-col md:flex-row justify-between items-center z-20 border-t border-white/10 pt-6">
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Bin Masud. Engineered for perfection.
            </span>
            <div className="flex gap-6 text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link href="/admin" className="hover:text-[#ff007f] transition-colors">Admin Portal</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
