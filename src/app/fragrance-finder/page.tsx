'use client';

import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

const questions = [
  {
    id: 1,
    question: "Who are you selecting this fragrance for?",
    options: ["For Myself (Male)", "For Myself (Female)", "Unisex / Shared", "As a Gift"],
  },
  {
    id: 2,
    question: "What scent profile resonates with your soul?",
    options: ["Deep, Woody & Smoky (Oud, Leather)", "Floral & Romantic (Rose, Jasmine)", "Fresh & Invigorating (Citrus, Aqua)", "Warm & Spicy (Amber, Saffron)"],
  },
  {
    id: 3,
    question: "When will you wear this masterpiece?",
    options: ["Everyday Elegance", "Special Evening Occasions", "Spiritual Moments", "Signature Scent (All the time)"],
  },
  {
    id: 4,
    question: "How would you describe your desired presence?",
    options: ["Subtle & Mysterious", "Commanding & Powerful", "Soft & Comforting", "Fresh & Energetic"],
  }
];

export default function FragranceFinder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [matchedProduct, setMatchedProduct] = useState<any>(null);

  React.useEffect(() => {
    fetch('/api/products', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data && data.products) setProducts(data.products);
        else if (Array.isArray(data)) setProducts(data);
      })
      .catch(err => console.error("Failed to fetch products", err));
  }, []);

  const calculateMatch = (finalAnswers: string[]) => {
    if (!products || products.length === 0) return null;
    let bestMatch = products[0];
    let maxScore = -1;

    products.forEach(product => {
      let score = 0;
      const catName = product.category?.name?.toLowerCase() || '';
      const desc = product.description?.toLowerCase() || '';
      const top = Array.isArray(product.topNotes) ? product.topNotes.join(' ').toLowerCase() : '';
      const base = Array.isArray(product.baseNotes) ? product.baseNotes.join(' ').toLowerCase() : '';
      const name = product.name?.toLowerCase() || '';
      
      // Profile
      const profile = finalAnswers[1] || "";
      if (profile.includes("Woody") && (catName.includes('oud') || desc.includes('wood') || base.includes('wood') || name.includes('oud'))) score += 3;
      if (profile.includes("Floral") && (catName.includes('rose') || top.includes('rose') || name.includes('rose'))) score += 3;
      if (profile.includes("Fresh") && (catName.includes('musk') || desc.includes('fresh'))) score += 3;
      if (profile.includes("Spicy") && (top.includes('saffron') || base.includes('amber') || name.includes('zafran'))) score += 3;

      // Presence
      const presence = finalAnswers[3] || "";
      if (presence.includes("Commanding") && catName.includes('oud')) score += 2;
      if (presence.includes("Soft") && catName.includes('musk')) score += 2;
      
      // Bonus for higher stock to avoid recommending out of stock
      if (product.stock > 0) score += 1;

      if (score > maxScore) {
        maxScore = score;
        bestMatch = product;
      }
    });

    return bestMatch;
  };

  const handleOptionSelect = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsAnalyzing(true);
      const match = calculateMatch(newAnswers);
      setMatchedProduct(match);

      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResult(true);
      }, 3000);
    }
  };

  const getFallbackImage = (categoryObj: any) => {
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
    <div className="bg-dark min-h-screen pt-32">
      <Navbar />

      <div className="container mx-auto px-6 flex flex-col items-center justify-center min-h-[70vh]">
        
        {!isAnalyzing && !showResult && (
          <div className="w-full max-w-2xl text-center">
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">AI Fragrance Finder</span>
            
            <div className="flex justify-center gap-2 mb-12">
              {questions.map((_, i) => (
                <div key={i} className={`h-1 w-12 rounded-full transition-colors duration-500 ${i <= currentStep ? 'bg-gold' : 'bg-white/20'}`} />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-serif text-3xl md:text-5xl text-white mb-12 leading-tight">
                  {questions[currentStep].question}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[currentStep].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      className="glass-panel text-white py-6 px-6 text-left hover:bg-gold hover:text-dark transition-all duration-300 group flex justify-between items-center"
                    >
                      <span className="tracking-widest text-sm uppercase">{option}</span>
                      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {isAnalyzing && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="flex flex-col items-center text-center"
          >
            <Sparkles className="text-gold w-16 h-16 animate-pulse mb-8" />
            <h2 className="font-serif text-4xl text-white mb-4">Consulting the Master Perfumers...</h2>
            <p className="text-white/50 tracking-widest uppercase text-sm">Analyzing your aura and preferences</p>
          </motion.div>
        )}

        {showResult && matchedProduct && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8 }}
            className="w-full max-w-4xl text-center pb-20"
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Your Perfect Match</span>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-12">{matchedProduct.name}</h2>
            
            <div className="flex flex-col md:flex-row gap-12 text-left bg-white/5 border border-white/10 p-8 rounded-sm items-center">
              <div className="w-full md:w-1/2 bg-black/50 rounded-xl overflow-hidden">
                <img 
                  src={matchedProduct.images?.[0] || getFallbackImage(matchedProduct.category)} 
                  alt={matchedProduct.name} 
                  className="w-full object-cover h-[400px] opacity-90" 
                />
              </div>
              <div className="w-full md:w-1/2">
                <p className="text-white/70 font-light leading-relaxed mb-8">
                  {matchedProduct.description}
                  <br /><br />
                  Based on your answers, this is the absolute best match for your aura and preferences.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div>
                    <span className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Top Notes</span>
                    <span className="text-white text-sm">{Array.isArray(matchedProduct.topNotes) ? matchedProduct.topNotes.join(', ') : 'Exotic Florals'}</span>
                  </div>
                  <div>
                    <span className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Base</span>
                    <span className="text-white text-sm">{Array.isArray(matchedProduct.baseNotes) ? matchedProduct.baseNotes.join(', ') : 'Rich Woods & Musk'}</span>
                  </div>
                </div>
                <Link href={`/shop/${matchedProduct.id}`} className="inline-block bg-gold text-dark uppercase tracking-widest font-bold text-sm px-10 py-4 hover:bg-white transition-colors">
                  View Full Details
                </Link>
              </div>
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
