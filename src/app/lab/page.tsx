'use client';

import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { motion } from 'framer-motion';
import { Beaker, Sparkles, Droplets, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

const baseNotes = [
  { id: 'oud', name: 'Cambodian Oud', color: '#ff5e00', desc: 'Deep, woody, rich' },
  { id: 'sandal', name: 'Mysore Sandal', color: '#facc15', desc: 'Creamy, smooth, classic' },
  { id: 'musk', name: 'White Musk', color: '#ffffff', desc: 'Clean, powdery, soft' },
];

const heartNotes = [
  { id: 'rose', name: 'Taif Rose', color: '#ff007f', desc: 'Floral, intense, romantic' },
  { id: 'jasmine', name: 'Night Jasmine', color: '#b000ff', desc: 'Sweet, exotic, opulent' },
  { id: 'saffron', name: 'Persian Saffron', color: '#ef4444', desc: 'Spicy, leathery, warm' },
];

const topNotes = [
  { id: 'citrus', name: 'Bergamot', color: '#00f0ff', desc: 'Fresh, zesty, bright' },
  { id: 'mint', name: 'Wild Mint', color: '#22c55e', desc: 'Cool, crisp, refreshing' },
  { id: 'pepper', name: 'Pink Pepper', color: '#f472b6', desc: 'Sharp, vibrant, energetic' },
];

export default function LabPage() {
  const [selectedBase, setSelectedBase] = useState<string | null>(null);
  const [selectedHeart, setSelectedHeart] = useState<string | null>(null);
  const [selectedTop, setSelectedTop] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  
  const { addItem } = useCartStore();

  const handleBrew = () => {
    if (!selectedBase || !selectedHeart || !selectedTop || !customName) {
      alert("Please select all 3 notes and name your creation!");
      return;
    }

    addItem({
      id: `CUSTOM-${Date.now()}`,
      name: customName,
      price: 1500, // Premium price for custom mix
      size: '12ml',
      quantity: 1
    });

    alert("Your custom masterpiece has been added to the cart!");
  };

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative text-white overflow-hidden">
      <Navbar />

      {/* Abstract Backgrounds */}
      <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-[#b000ff] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-20 -right-20 w-[500px] h-[500px] bg-[#00f0ff] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        <div className="text-center mb-16">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6">
            <Beaker size={32} className="text-[#00f0ff]" />
          </motion.div>
          <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter mb-4">THE <span className="text-gradient-neon">LAB</span></h1>
          <p className="text-white/60 uppercase tracking-widest text-sm font-bold max-w-xl mx-auto">
            Become the master perfumer. Mix your own signature attar by selecting premium base, heart, and top notes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Notes Selection */}
          <div className="lg:col-span-2 space-y-8">
            
            <div className="glass-panel p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Droplets size={100} color="#ff5e00" /></div>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                <div className="w-6 h-6 rounded-full bg-[#ff5e00]/20 text-[#ff5e00] flex items-center justify-center text-xs">1</div> 
                Base Notes <span className="text-xs text-white/50 ml-2 font-normal">(The Foundation)</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {baseNotes.map(note => (
                  <button 
                    key={note.id}
                    onClick={() => setSelectedBase(note.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedBase === note.id ? 'bg-white/10 border-[#ff5e00] shadow-[0_0_15px_rgba(255,94,0,0.2)]' : 'bg-black/50 border-white/5 hover:border-white/20'}`}
                  >
                    <h3 className="font-bold text-white mb-1" style={{ color: selectedBase === note.id ? note.color : 'white' }}>{note.name}</h3>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">{note.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-panel p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Droplets size={100} color="#ff007f" /></div>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                <div className="w-6 h-6 rounded-full bg-[#ff007f]/20 text-[#ff007f] flex items-center justify-center text-xs">2</div> 
                Heart Notes <span className="text-xs text-white/50 ml-2 font-normal">(The Character)</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {heartNotes.map(note => (
                  <button 
                    key={note.id}
                    onClick={() => setSelectedHeart(note.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedHeart === note.id ? 'bg-white/10 border-[#ff007f] shadow-[0_0_15px_rgba(255,0,127,0.2)]' : 'bg-black/50 border-white/5 hover:border-white/20'}`}
                  >
                    <h3 className="font-bold text-white mb-1" style={{ color: selectedHeart === note.id ? note.color : 'white' }}>{note.name}</h3>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">{note.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-panel p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10"><Droplets size={100} color="#00f0ff" /></div>
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                <div className="w-6 h-6 rounded-full bg-[#00f0ff]/20 text-[#00f0ff] flex items-center justify-center text-xs">3</div> 
                Top Notes <span className="text-xs text-white/50 ml-2 font-normal">(The First Impression)</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {topNotes.map(note => (
                  <button 
                    key={note.id}
                    onClick={() => setSelectedTop(note.id)}
                    className={`p-4 rounded-xl border text-left transition-all ${selectedTop === note.id ? 'bg-white/10 border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]' : 'bg-black/50 border-white/5 hover:border-white/20'}`}
                  >
                    <h3 className="font-bold text-white mb-1" style={{ color: selectedTop === note.id ? note.color : 'white' }}>{note.name}</h3>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">{note.desc}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Creation Summary */}
          <div className="lg:col-span-1">
            <div className="glass-panel-glow p-8 sticky top-32 border border-[#b000ff]/30">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Your Formula</h2>
                <Sparkles className="text-[#b000ff]" size={20} />
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest font-bold mb-1">Top Note</label>
                  <p className="font-bold text-white">{topNotes.find(n => n.id === selectedTop)?.name || '---'}</p>
                </div>
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest font-bold mb-1">Heart Note</label>
                  <p className="font-bold text-white">{heartNotes.find(n => n.id === selectedHeart)?.name || '---'}</p>
                </div>
                <div>
                  <label className="block text-white/50 text-[10px] uppercase tracking-widest font-bold mb-1">Base Note</label>
                  <p className="font-bold text-white">{baseNotes.find(n => n.id === selectedBase)?.name || '---'}</p>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Name Your Creation</label>
                <input 
                  type="text" 
                  value={customName}
                  onChange={e => setCustomName(e.target.value)}
                  placeholder="e.g. Midnight Mirage"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors" 
                />
              </div>

              <div className="flex justify-between items-end mb-6">
                <span className="text-sm font-bold text-white/50">Custom Blend Price</span>
                <span className="text-3xl font-black text-[#00f0ff]">₹1500</span>
              </div>

              <button 
                onClick={handleBrew}
                className="btn-neon w-full flex justify-center items-center gap-2"
                style={{ background: 'linear-gradient(45deg, #b000ff, #00f0ff)' }}
              >
                Brew & Add to Cart <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
