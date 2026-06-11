/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useEffect, useState, useRef } from 'react';
import Navbar from '@/components/ui/Navbar';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ArrowLeft, Droplets, Wind, Sparkles, Heart } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, MeshTransmissionMaterial, Text } from '@react-three/drei';

function AttarCrystal({ category, name }: { category: string, name?: string }) {
  const meshRef = useRef<any>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.1;
    }
  });

  const color = category === 'Oud' ? '#ff5e00' :
                category === 'Musk' ? '#b000ff' :
                category === 'Rose' ? '#ff007f' :
                category === 'Sandal' ? '#facc15' : '#00f0ff';

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <octahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial 
          backside 
          samples={4} 
          thickness={1} 
          chromaticAberration={1} 
          anisotropy={0.3} 
          distortion={0.5} 
          distortionScale={0.5} 
          temporalDistortion={0.1} 
          color={color} 
          transmission={0.9} 
          roughness={0.1}
          ior={1.5}
        />
        {name && (
          <Text
            position={[0, 0, 0]}
            fontSize={0.2}
            color="white"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/cinzel/v19/8vIJ7ww63mVu7gtL8E0Eow.woff"
            outlineWidth={0.01}
            outlineColor="#000000"
          >
            {name}
          </Text>
        )}
      </mesh>
    </Float>
  );
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = React.use(params);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<any[]>([]);
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const { addItem } = useCartStore();
  const { user, token, updateUser, isAuthenticated } = useUserStore();

  useEffect(() => {
    fetch('/api/products', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        const productsArray = data && data.products ? data.products : (Array.isArray(data) ? data : []);
        const found = productsArray.find((p: any) => String(p.id) === resolvedParams.id);
        setProduct(found);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    // Fetch reviews
    fetch(`/api/reviews/product/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(err => console.error(err));
  }, [resolvedParams.id]);

  if (loading) return <div className="min-h-screen bg-[#030108] text-white flex items-center justify-center font-display font-black text-2xl">Brewing Essence...</div>;
  if (!product) return <div className="min-h-screen bg-[#030108] text-white flex items-center justify-center font-display font-black text-2xl">Attar Not Found</div>;

  const handleAddToCart = () => {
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
    alert(`Added ${product.name} to your cart!`);
  };

  const isWishlisted = user?.wishlist?.includes(String(product.id));

  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      alert("Please login to save items to your wishlist.");
      return;
    }
    const currentList = user?.wishlist || [];
    if (isWishlisted) {
      updateUser({ wishlist: currentList.filter(id => id !== String(product.id)) });
    } else {
      updateUser({ wishlist: [...currentList, String(product.id)] });
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please login to submit a review.");
      return;
    }
    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ productId: String(product.id), rating: ratingInput, comment: commentInput })
      });
      if (res.ok) {
        const newReview = await res.json();
        setReviews([newReview, ...reviews]);
        setCommentInput('');
        setRatingInput(5);
        alert('Review submitted successfully!');
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to submit review');
      }
    } catch(err) {
      alert('Error submitting review');
    }
    setIsSubmittingReview(false);
  };

  const averageRating = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '5.0';

  const getNotes = (cat: string) => {
    if (cat === 'Oud') return { top: 'Saffron, Nutmeg', heart: 'Agarwood (Oud), Leather', base: 'Patchouli, Musk' };
    if (cat === 'Musk') return { top: 'White Lily, Bergamot', heart: 'Pure White Musk, Jasmine', base: 'Amber, Vanilla' };
    if (cat === 'Rose') return { top: 'Pink Pepper, Citrus', heart: 'Taif Rose, Peony', base: 'Sandalwood, Musk' };
    if (cat === 'Sandal') return { top: 'Cardamom, Iris', heart: 'Mysore Sandalwood, Cedar', base: 'Ambergris, Vetiver' };
    return { top: 'Bergamot, Lavender', heart: 'Spices, Floral Notes', base: 'Woods, Musk' }; // Premium default
  };

  const catName = product.category && typeof product.category === 'object' ? product.category.name : (product.category || 'Premium');
  const notes = getNotes(catName);
  const themeColor = catName === 'Oud' ? '#ff5e00' :
                     catName === 'Musk' ? '#b000ff' :
                     catName === 'Rose' ? '#ff007f' :
                     catName === 'Sandal' ? '#facc15' : '#00f0ff';

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative overflow-hidden">
      <Navbar />
      
      {/* Dynamic Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10 pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: themeColor }}
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <Link href="/shop" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 uppercase tracking-widest text-xs font-bold">
          <ArrowLeft size={16} /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* 3D Viewer Section */}
          <div className="glass-panel-glow h-[400px] lg:h-[600px] rounded-[3rem] relative overflow-hidden flex flex-col items-center justify-center">
            <div className="w-full h-full cursor-grab active:cursor-grabbing relative">
              {product.images && product.images.length > 0 ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded-[3rem]" />
              ) : (
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                  <ambientLight intensity={1} />
                  <directionalLight position={[10, 10, 10]} intensity={2} />
                  <Environment preset="city" />
                  <AttarCrystal category={catName} name={product.name} />
                  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                </Canvas>
              )}
            </div>
            {!(product.images && product.images.length > 0) && (
              <p className="absolute bottom-8 text-white/30 text-xs tracking-[0.3em] uppercase font-bold text-center w-full">Interactive 3D Essence Viewer<br/>Drag to rotate</p>
            )}
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <span className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border" style={{ color: themeColor, borderColor: `${themeColor}40`, backgroundColor: `${themeColor}10` }}>
                {catName} Collection
              </span>
              <h1 className="font-display font-black text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-none tracking-tighter">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-2xl font-black mb-8 flex-wrap">
                <span className="text-white">₹{product.price || 250}</span>
                <span className="text-white/20">|</span>
                <span className="text-white/60 text-base font-bold uppercase tracking-widest">12ML Pure Oil</span>
              </div>
            </div>

            <p className="text-white/70 text-lg leading-relaxed mb-12 font-medium">
              A masterful blend of pure, uncut oils. Alcohol-free and heavily concentrated for 24-hour longevity. This is not a perfume, it is an aura.
            </p>

            {/* Scent Pyramid */}
            <div className="space-y-6 mb-12">
              <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                <Sparkles size={16} style={{ color: themeColor }} /> Scent Pyramid
              </h3>
              
              <div className="glass-panel p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Wind size={20} className="text-white/50" />
                </div>
                <div>
                  <h4 className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Top Note (0-15 Mins)</h4>
                  <p className="text-white font-bold">{notes.top}</p>
                </div>
              </div>

              <div className="glass-panel p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Droplets size={20} className="text-white/50" />
                </div>
                <div>
                  <h4 className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Heart Note (15-60 Mins)</h4>
                  <p className="text-white font-bold">{notes.heart}</p>
                </div>
              </div>

              <div className="glass-panel p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Droplets size={20} style={{ color: themeColor }} />
                </div>
                <div>
                  <h4 className="text-white/40 text-xs uppercase tracking-widest font-bold mb-1">Base Note (1-24 Hrs)</h4>
                  <p className="text-white font-bold">{notes.base}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 py-5 rounded-full font-black text-lg tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-300 ${
                  product.stock === 0 
                    ? 'bg-red-500/20 text-red-500 cursor-not-allowed border border-red-500/30' 
                    : 'bg-white text-black hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]'
                }`}
              >
                <ShoppingCart size={24} /> {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              
              <button 
                onClick={handleToggleWishlist}
                className={`w-16 h-16 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  isWishlisted 
                    ? 'bg-[#ff007f]/20 border-[#ff007f] text-[#ff007f] hover:bg-[#ff007f]/40' 
                    : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white'
                }`}
                title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              >
                <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

        </div>

        {/* Reviews Section */}
        <div className="mt-24 border-t border-white/10 pt-16">
          <h2 className="font-display font-black text-3xl md:text-5xl text-white mb-12 flex items-center gap-4">
            Customer Reviews 
            <span className="text-xl bg-white/10 px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
              <Star className="text-yellow-400" fill="currentColor" size={20} /> {averageRating}
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Review Form */}
            <div className="lg:col-span-1">
              <div className="glass-panel p-6 md:p-8">
                <h3 className="font-bold text-white mb-6 uppercase tracking-widest">Write a Review</h3>
                {!isAuthenticated ? (
                  <p className="text-white/50 text-sm">Please <Link href="/login" className="text-gold underline">log in</Link> to share your experience.</p>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-6">
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-3">Rating</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button 
                            key={star} 
                            type="button" 
                            onClick={() => setRatingInput(star)}
                            className={`p-2 rounded-full transition-colors ${ratingInput >= star ? 'text-yellow-400 bg-yellow-400/10' : 'text-white/20 hover:text-white/50'}`}
                          >
                            <Star size={24} fill={ratingInput >= star ? 'currentColor' : 'none'} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-3">Your Experience</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Tell us about the scent, longevity, and compliments you received..."
                        value={commentInput}
                        onChange={e => setCommentInput(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors resize-none"
                      />
                    </div>
                    <button 
                      disabled={isSubmittingReview}
                      type="submit" 
                      className="btn-neon w-full"
                    >
                      {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Review List */}
            <div className="lg:col-span-2 space-y-6">
              {reviews.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-white/10 rounded-3xl">
                  <p className="text-white/40 font-bold uppercase tracking-widest">No reviews yet. Be the first!</p>
                </div>
              ) : (
                reviews.map(review => (
                  <div key={review.id} className="glass-panel p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="font-bold text-white block mb-1">{review.user?.name || 'Anonymous User'}</span>
                        <span className="text-white/40 text-xs uppercase tracking-widest">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex gap-1 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < review.rating ? 'currentColor' : 'none'} className={i >= review.rating ? 'text-white/20' : ''} />
                        ))}
                      </div>
                    </div>
                    <p className="text-white/70 leading-relaxed">"{review.comment}"</p>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
