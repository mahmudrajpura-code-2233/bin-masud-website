'use client';

import React, { useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import HeroScene from '@/components/3d/HeroScene';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles, Droplets, Wind, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {

  useEffect(() => {
    const sections = gsap.utils.toArray('.fade-up-section');
    sections.forEach((section: unknown) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 150, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.5, 
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
          }
        }
      );
    });

    const parallaxImages = gsap.utils.toArray('.parallax-bg');
    parallaxImages.forEach((bg: unknown) => {
      gsap.to(bg, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: (bg as HTMLElement).parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  }, []);

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        <HeroScene />
        
        <div className="relative z-10 text-center pointer-events-none mt-20 px-4 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mb-4"
          >
            <span className="inline-block glass-panel-glow px-6 py-2 rounded-full text-white/90 text-sm font-bold tracking-[0.2em] uppercase border border-[#ff007f]/30">
              The Future of Fragrance
            </span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 0.1, y: 0 }}
              transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
              className="absolute z-0 pointer-events-none w-[90vw] max-w-[600px] md:w-[1000px] h-auto flex justify-center items-center"
            >
              <Image 
                src="/images/logo_transparent.png" 
                alt="Bin Masud Watermark Logo" 
                width={1000} 
                height={800} 
                className="w-full h-auto object-contain mix-blend-screen" 
              />
            </motion.div>
            
            <h1 className="relative z-10 font-display font-black text-5xl md:text-[8rem] lg:text-[11rem] leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] mb-8">
              BIN MASUD
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="pointer-events-auto"
          >
            <Link href="/shop" className="btn-neon mt-4 flex items-center gap-2 mx-auto w-fit">
              Explore The Collection <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <div className="w-[2px] h-20 bg-white/10 relative overflow-hidden rounded-full">
            <motion.div 
              className="w-full h-full bg-gradient-to-b from-[#ff007f] to-[#00f0ff] absolute top-0 left-0"
              animate={{ y: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* NEW: The Heritage Section (Parallax) */}
      <section className="relative w-full h-[120vh] overflow-hidden flex items-center justify-center bg-black">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/dark_oud_wood.png" 
            alt="Ancient Dark Oud Wood" 
            fill 
            className="object-cover parallax-bg opacity-40 mix-blend-luminosity" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030108] via-transparent to-[#030108] z-10" />
        </div>
        
        <div className="relative z-20 text-center max-w-5xl px-6 fade-up-section">
          <h2 className="font-display font-black text-4xl md:text-6xl lg:text-8xl text-white mb-8 tracking-tighter mix-blend-overlay drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            CENTURIES OF <br/>
            <span className="text-gradient-fire">TRADITION</span>
          </h2>
          <p className="text-lg md:text-2xl lg:text-4xl font-light text-white/80 leading-relaxed max-w-4xl mx-auto">
            Before there were sprays, there was <strong className="text-[#ff5e00] font-bold">Attar</strong>. 
            We do not dilute our heritage with alcohol. We distill raw earth, burning wood, and blooming petals into pure, concentrated oil.
          </p>
        </div>
      </section>

      {/* NEW: The Categories (Three Pillars) */}
      <section className="relative w-full py-32 px-6 lg:px-12 max-w-[1600px] mx-auto z-10">
        <div className="text-center mb-24 fade-up-section">
          <span className="text-[#00f0ff] uppercase tracking-[0.3em] font-bold text-sm mb-4 block">The Families</span>
          <h2 className="font-display font-black text-5xl md:text-7xl text-white">CHOOSE YOUR <span className="text-gradient-neon">AURA</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full min-h-[600px]">
          {/* Oud */}
          <Link href="/shop" className="glass-panel group relative overflow-hidden flex flex-col justify-end p-0 fade-up-section h-[400px] md:h-[500px] hover:border-[#ff5e00] transition-colors duration-500 cursor-pointer">
            <Image src="/images/oud.png" alt="Oud Aura" fill className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] via-[#0a0710]/80 to-transparent z-10" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#ff5e00] rounded-full blur-[100px] opacity-20 group-hover:opacity-50 transition-all duration-700 z-10" />
            
            <div className="relative z-20 p-8">
              <h3 className="font-display font-black text-5xl text-white mb-4">OUD</h3>
              <p className="text-white/70 font-medium mb-8">Deep, smoky, and intensely masculine. The liquid gold of the Middle East.</p>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#ff5e00] font-bold group-hover:gap-4 transition-all">
                Explore Collection <ChevronRight size={16} />
              </span>
            </div>
          </Link>

          {/* Musk */}
          <Link href="/shop" className="glass-panel group relative overflow-hidden flex flex-col justify-end p-0 fade-up-section md:translate-y-12 h-[400px] md:h-[500px] hover:border-[#b000ff] transition-colors duration-500 cursor-pointer">
            <Image src="/images/musk.png" alt="Musk Aura" fill className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] via-[#0a0710]/80 to-transparent z-10" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#b000ff] rounded-full blur-[100px] opacity-20 group-hover:opacity-50 transition-all duration-700 z-10" />
            
            <div className="relative z-20 p-8">
              <h3 className="font-display font-black text-5xl text-white mb-4">MUSK</h3>
              <p className="text-white/70 font-medium mb-8">Clean, powdery, and animalic. A scent that adapts entirely to your skin chemistry.</p>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#b000ff] font-bold group-hover:gap-4 transition-all">
                Explore Collection <ChevronRight size={16} />
              </span>
            </div>
          </Link>

          {/* Floral */}
          <Link href="/shop" className="glass-panel group relative overflow-hidden flex flex-col justify-end p-0 fade-up-section md:translate-y-24 h-[400px] md:h-[500px] hover:border-[#ff007f] transition-colors duration-500 cursor-pointer">
            <Image src="/images/rose.png" alt="Floral Aura" fill className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] via-[#0a0710]/80 to-transparent z-10" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#ff007f] rounded-full blur-[100px] opacity-20 group-hover:opacity-50 transition-all duration-700 z-10" />
            
            <div className="relative z-20 p-8">
              <h3 className="font-display font-black text-5xl text-white mb-4">FLORAL</h3>
              <p className="text-white/70 font-medium mb-8">Damascus rose, jasmine, and lotus. Highly concentrated nectar that lasts for days.</p>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#ff007f] font-bold group-hover:gap-4 transition-all">
                Explore Collection <ChevronRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* The Alchemy of Scent (Image Section) */}
      <section className="relative w-full py-32 px-6 lg:px-12 max-w-[1600px] mx-auto z-10">
        <div className="text-center mb-20 fade-up-section">
          <h2 className="font-display font-black text-5xl md:text-7xl text-white mb-6">THE <span className="text-gradient-neon">ALCHEMY</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-medium">
            We extract the raw, natural essence of the earth and fuse it with cutting-edge technology to create attars that don&apos;t just smell—they resonate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="glass-panel p-4 pb-12 fade-up-section group">
            <div className="w-full h-[500px] rounded-2xl overflow-hidden relative mb-8">
              <div className="absolute inset-0 bg-[#ff007f]/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
              <Image 
                src="/images/neon_pink_attar.png" 
                alt="Neon Pink Attar" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="px-8">
              <div className="flex items-center gap-3 mb-4 text-[#ff007f]">
                <Sparkles size={24} />
                <span className="font-bold tracking-widest uppercase text-sm">Neon Rose & Musk</span>
              </div>
              <h3 className="text-4xl font-black text-white mb-4">The Pink Elixir</h3>
              <p className="text-white/70 font-medium leading-relaxed">
                A hyper-modern take on traditional floral notes. We isolate the sweetest compounds of Damascus rose and fuse them with synthetic crystalline musk for a scent that glows as bright as neon.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-4 pb-12 fade-up-section group mt-0 md:mt-20">
            <div className="w-full h-[500px] rounded-2xl overflow-hidden relative mb-8">
              <div className="absolute inset-0 bg-[#00f0ff]/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500" />
              <Image 
                src="/images/neon_blue_attar.png" 
                alt="Neon Blue Attar" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="px-8">
              <div className="flex items-center gap-3 mb-4 text-[#00f0ff]">
                <Droplets size={24} />
                <span className="font-bold tracking-widest uppercase text-sm">Electric Aquatic Oud</span>
              </div>
              <h3 className="text-4xl font-black text-white mb-4">Cybernetic Ocean</h3>
              <p className="text-white/70 font-medium leading-relaxed">
                Deep, ancient agarwood meets the chilling rush of synthetic oceanic ozone. This is a fragrance engineered to smell like a thunderstorm in a futuristic metropolis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-20 bg-white/5 border-y border-white/10 overflow-hidden flex flex-col justify-center">
        <div className="flex w-[200%] animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex whitespace-nowrap items-center gap-16 px-8">
              <span className="text-6xl font-black text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.2)]">Oud Al Khair</span>
              <span className="w-4 h-4 rounded-full bg-[#ff007f]"></span>
              <span className="text-6xl font-black text-white">Baccarat Rouge</span>
              <span className="w-4 h-4 rounded-full bg-[#00f0ff]"></span>
              <span className="text-6xl font-black text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.2)]">Musk Al Tahara</span>
              <span className="w-4 h-4 rounded-full bg-[#ff007f]"></span>
              <span className="text-6xl font-black text-white">Amber Wood</span>
              <span className="w-4 h-4 rounded-full bg-[#00f0ff]"></span>
            </div>
          ))}
        </div>
      </section>



      {/* Bento Box Story Section */}
      <section className="relative w-full py-32 px-6 lg:px-12 max-w-[1600px] mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Large Bento */}
          <div className="md:col-span-8 glass-panel-glow p-12 flex flex-col justify-between min-h-[500px] fade-up-section relative overflow-hidden group bg-cover bg-center">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff007f] rounded-full blur-[120px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="relative z-10">
              <h3 className="text-white/50 font-bold tracking-widest uppercase text-sm mb-6">Over 230 Varieties</h3>
              <h2 className="text-5xl md:text-7xl font-display font-black text-white leading-tight max-w-2xl">
                The Master <span className="text-gradient-fire">Collection</span>
              </h2>
            </div>
            <div className="relative z-10 mt-12 flex justify-between items-end">
              <p className="text-white/70 text-lg max-w-md font-medium leading-relaxed">
                From pure Sandalwood to high-end designer impressions. Every bottle is a masterpiece of longevity and projection.
              </p>
              <Link href="/shop" className="h-16 w-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 hover:bg-[#00f0ff] transition-all duration-300">
                <ArrowUpRight size={28} />
              </Link>
            </div>
          </div>

          {/* Secondary Bento 1 */}
          <div className="md:col-span-4 glass-panel p-8 min-h-[500px] flex flex-col justify-end fade-up-section relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#00f0ff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-0" />
            <div className="relative z-10">
              <Wind className="text-[#00f0ff] mb-6" size={48} />
              <h3 className="text-3xl font-black text-white mb-4">Alcohol Free</h3>
              <p className="text-white/70 font-medium leading-relaxed">
                100% pure concentrated fragrance oils. No dilution. Unmatched sillage and all-day longevity on the skin.
              </p>
            </div>
          </div>

        </div>

        {/* Massive AI Section */}
        <div className="mt-6 glass-panel-glow p-12 lg:p-24 fade-up-section relative overflow-hidden flex flex-col items-center text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#b000ff] rounded-full blur-[200px] opacity-20 pointer-events-none" />
            
            <h2 className="text-5xl lg:text-8xl font-black text-white mb-8 relative z-10 tracking-tighter">
              FIND YOUR <br/><span className="text-gradient-neon">SIGNATURE</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mb-12 relative z-10 font-medium">
              Don&apos;t know where to start? Let our AI-driven algorithm analyze your preferences and recommend the perfect attar notes tailored exclusively for your chemistry.
            </p>
            <Link href="/fragrance-finder" className="btn-neon !px-12 !py-6 !text-lg relative z-10">
              Launch AI Scent Finder
            </Link>
        </div>
      </section>

      {/* NEW: Join Newsletter / Footer Prelude */}
      <section className="relative w-full py-32 bg-black border-t border-white/10 mt-20 fade-up-section">
        <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
          <h2 className="font-display font-black text-5xl text-white mb-8">JOIN THE <span className="text-[#00f0ff]">INNER CIRCLE</span></h2>
          <p className="text-white/60 text-lg mb-12">
            Get exclusive access to limited-batch oud releases, private wholesale pricing, and 15% off your first master collection order.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
            <input 
              type="email" 
              required
              placeholder="Enter your email address" 
              className="flex-1 bg-black border border-white/10 text-white rounded-full px-8 py-5 focus:outline-none focus:border-[#00f0ff] focus:ring-1 focus:ring-[#00f0ff] transition-all font-medium placeholder-white/40"
            />
            <button type="submit" className="btn-neon !rounded-full !py-5 !px-10 whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
      
    </>
  );
}
