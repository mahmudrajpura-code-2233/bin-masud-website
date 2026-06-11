'use client';

import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { PresentationControls, Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import { Star, Plus, Minus, ShoppingBag, Heart } from 'lucide-react';

function Product3DBottle() {
  return (
    <group position={[0, -1.5, 0]}>
      {/* High detail bottle for product page */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.8, 4, 64]} />
        <MeshTransmissionMaterial 
          backside
          samples={16}
          thickness={0.8}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transmission={0.98}
          ior={1.5}
          color="#d68f3f" 
        />
      </mesh>
      
      {/* Liquid */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[1.4, 1.7, 3.2, 64]} />
        <meshPhysicalMaterial 
          color="#864828"
          roughness={0.1}
          transmission={0.8}
          thickness={1.5}
          ior={1.4}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 2.3, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.7, 0.6, 32]} />
        <meshStandardMaterial color="#dda966" metalness={1} roughness={0.1} />
      </mesh>

      {/* Cap */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <octahedronGeometry args={[1, 2]} />
        <MeshTransmissionMaterial 
          samples={16}
          thickness={1}
          roughness={0}
          transmission={1}
          ior={1.8}
          color="#ffffff"
        />
      </mesh>
    </group>
  );
}

const product = {
  name: "Royal Oud Supreme",
  price: 150,
  description: "An extraordinary journey into the heart of the Middle East. Royal Oud Supreme is crafted from 50-year aged Cambodian Agarwood, blended masterfully with Taif Rose and deep Amber. A fragrance that doesn't just linger, but commands presence.",
  longevity: "24+ Hours",
  gender: "Unisex",
  occasion: "Evening / Formal",
  sizes: ["3ml", "6ml", "12ml", "25ml", "50ml"],
  notes: {
    top: ["Saffron", "Nutmeg", "Lavender"],
    middle: ["Agarwood (Oud)", "Taif Rose", "Patchouli"],
    base: ["Amber", "Musk", "Leather"]
  }
};

export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState('12ml');
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-dark min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* 3D Viewer Side */}
          <div className="lg:w-1/2 relative h-[600px] lg:h-[800px] rounded-sm overflow-hidden glass-panel flex flex-col">
            <div className="absolute top-6 left-6 z-10 flex gap-2">
              <span className="bg-white/10 backdrop-blur-md px-3 py-1 text-xs uppercase tracking-widest border border-white/20 text-white">360° View</span>
              <span className="bg-gold px-3 py-1 text-xs uppercase tracking-widest text-dark font-bold">Best Seller</span>
            </div>
            
            <Canvas shadows camera={{ position: [0, 0, 10], fov: 40 }} className="flex-grow">
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#dda966" />
              
              <PresentationControls
                global
                rotation={[0, 0, 0]}
                polar={[-0.2, 0.2]}
                azimuth={[-Math.PI, Math.PI]}
              >
                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                  <Product3DBottle />
                </Float>
              </PresentationControls>
              
              <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={15} blur={2} far={4} color="#000000" />
              <Environment preset="city" />
            </Canvas>

            <div className="absolute bottom-6 left-0 w-full text-center pointer-events-none">
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Drag to rotate</span>
            </div>
          </div>

          {/* Product Info Side */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-white/50 text-sm">(128 Reviews)</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl text-white mb-2">{product.name}</h1>
              <p className="text-2xl text-gold font-sans mb-8">${product.price}.00</p>

              <p className="text-white/70 font-light leading-relaxed mb-10">
                {product.description}
              </p>

              {/* Fragrance Pyramid */}
              <div className="mb-10 p-6 glass-panel-gold rounded-sm border border-gold/20">
                <h3 className="text-gold uppercase tracking-[0.2em] text-xs mb-6 text-center">Fragrance Pyramid</h3>
                <div className="space-y-4">
                  <div className="flex flex-col items-center">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Top Notes</span>
                    <span className="text-white text-sm">{product.notes.top.join(' • ')}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Middle Notes</span>
                    <span className="text-white text-sm">{product.notes.middle.join(' • ')}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-white/50 text-[10px] uppercase tracking-widest mb-1">Base Notes</span>
                    <span className="text-white text-sm">{product.notes.base.join(' • ')}</span>
                  </div>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4 mb-10">
                <div className="text-center p-4 border border-white/10 rounded-sm">
                  <span className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Longevity</span>
                  <span className="text-white text-sm">{product.longevity}</span>
                </div>
                <div className="text-center p-4 border border-white/10 rounded-sm">
                  <span className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Gender</span>
                  <span className="text-white text-sm">{product.gender}</span>
                </div>
                <div className="text-center p-4 border border-white/10 rounded-sm">
                  <span className="block text-white/50 text-[10px] uppercase tracking-widest mb-1">Occasion</span>
                  <span className="text-white text-sm">{product.occasion}</span>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <span className="block text-white uppercase tracking-widest text-xs mb-4">Select Size</span>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border text-sm transition-all duration-300 ${
                        selectedSize === size 
                          ? 'border-gold text-gold bg-gold/10' 
                          : 'border-white/20 text-white/70 hover:border-white/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 border-t border-white/10 pt-8 mt-8">
                <div className="flex items-center border border-white/20 rounded-sm h-14">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 text-white/50 hover:text-white transition-colors">
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center text-white">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 text-white/50 hover:text-white transition-colors">
                    <Plus size={16} />
                  </button>
                </div>

                <button className="flex-grow h-14 bg-gold text-dark uppercase tracking-widest font-bold text-sm hover:bg-white transition-colors flex items-center justify-center gap-2">
                  <ShoppingBag size={18} />
                  Add to Cart
                </button>

                <button className="h-14 w-14 border border-white/20 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-colors rounded-sm">
                  <Heart size={20} />
                </button>
              </div>

            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
