/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';
import { ArrowRight, CreditCard, Lock, Smartphone, Banknote, Tag, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutPage() {
  const { items, getSubtotal, getTotal, discount, shipping, couponCode, applyCoupon, setShipping, clearCart } = useCartStore();
  const { user } = useUserStore();
  const router = useRouter();
  
  const subtotal = getSubtotal();
  const total = getTotal();
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [useSavedAddress, setUseSavedAddress] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    orderNotes: ''
  });

  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: ''
  });

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Dynamic Shipping Calculation (Free over 2000, else 100)
  useEffect(() => {
    if (subtotal > 2000) {
      setShipping(0);
    } else if (subtotal > 0) {
      setShipping(100);
    }
  }, [subtotal, setShipping]);

  // Handle saved address selection
  useEffect(() => {
    if (useSavedAddress && selectedAddressId && user?.savedAddresses) {
      const addr = user.savedAddresses.find(a => a.id === selectedAddressId);
      if (addr) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData(prev => ({
          ...prev,
          street: addr.street,
          city: addr.city,
          state: addr.state,
          zipCode: addr.zipCode
        }));
      }
    } else if (!useSavedAddress) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(prev => ({ ...prev, street: '', city: '', state: '', zipCode: '' }));
    }
  }, [useSavedAddress, selectedAddressId, user]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.toUpperCase() === 'BINMASUD10') {
      applyCoupon('BINMASUD10', subtotal * 0.1); // 10% off
      setCouponError('');
    } else {
      setCouponError('Invalid or expired coupon code.');
      applyCoupon('', 0);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setLoading(true);

    try {
      // Simulate Payment Processing Delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const orderPayload = {
        shippingAddress: {
          name: formData.name,
          email: formData.email,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          size: item.size
        })),
        paymentMethod,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to create order');
      }
      
      setShowSuccess(true);
      clearCart();
      
      setTimeout(() => {
        router.push('/profile');
      }, 3000);
    } catch (err: any) {
      alert(err.message || 'Payment Failed.');
      setLoading(false);
    }
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <div className="bg-[#030108] min-h-screen pt-32 text-center text-white">
        <h1 className="text-3xl font-bold mb-6">Your cart is empty.</h1>
        <button onClick={() => router.push('/shop')} className="btn-neon">Return to Shop</button>
      </div>
    );
  }

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative text-white">
      <Navbar />

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-panel-glow p-12 text-center max-w-lg w-full border-[#00f0ff]/50"
            >
              <div className="w-24 h-24 bg-gradient-to-r from-[#00f0ff] to-[#b000ff] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(0,240,255,0.5)]">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-4xl font-black mb-4">Order Successful!</h2>
              <p className="text-white/60 mb-8 font-medium">Your signature scent is being prepared. An invoice has been sent to your email.</p>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3 }}
                  className="h-full bg-gradient-to-r from-[#00f0ff] to-[#b000ff]"
                />
              </div>
              <p className="text-white/40 text-xs mt-4 uppercase tracking-widest">Redirecting to Dashboard...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="mb-12">
          <h1 className="font-display font-black text-4xl mb-2 tracking-tighter">SECURE <span className="text-gradient-neon">CHECKOUT</span></h1>
          <p className="text-white/50 text-sm tracking-widest uppercase flex items-center gap-2"><Lock size={14} /> 256-bit Encrypted Transaction</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-7 space-y-8">
            {/* Shipping Form */}
            <div className="glass-panel p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs">1</div> 
                  Shipping Details
                </h2>
                {user?.savedAddresses && user.savedAddresses.length > 0 && (
                  <button 
                    type="button"
                    onClick={() => setUseSavedAddress(!useSavedAddress)}
                    className="text-xs uppercase tracking-widest font-bold text-[#00f0ff] hover:text-white transition-colors"
                  >
                    {useSavedAddress ? 'Enter New Address' : 'Use Saved Address'}
                  </button>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Full Name</label>
                    <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" 
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Email</label>
                    <input required type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" 
                      value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>

                {useSavedAddress ? (
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Select Saved Address</label>
                    <select 
                      className="w-full bg-black/50 border border-[#00f0ff]/50 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors"
                      value={selectedAddressId}
                      onChange={(e) => setSelectedAddressId(e.target.value)}
                      required
                    >
                      <option value="">-- Choose an address --</option>
                      {user?.savedAddresses?.map(addr => (
                        <option key={addr.id} value={addr.id}>
                          {addr.street}, {addr.city}, {addr.state} - {addr.zipCode}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Address</label>
                      <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" placeholder="Street address, apartment, suite, etc." 
                        value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">City</label>
                      <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" 
                        value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">State</label>
                      <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" 
                        value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">PIN Code</label>
                      <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" 
                        value={formData.zipCode} onChange={e => setFormData({...formData, zipCode: e.target.value})} />
                    </div>
                  </div>
                )}
                
                <div>
                  <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Order Notes (Optional)</label>
                  <textarea 
                    rows={2} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors resize-none" 
                    placeholder="E.g., Leave package at the door."
                    value={formData.orderNotes} 
                    onChange={e => setFormData({...formData, orderNotes: e.target.value})} 
                  />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="glass-panel p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#b000ff] rounded-full blur-[100px] opacity-10 pointer-events-none" />
              
              <h2 className="text-xl font-bold mb-8 flex items-center gap-3 relative z-10">
                <div className="w-8 h-8 rounded-full bg-[#b000ff]/20 text-[#b000ff] flex items-center justify-center text-xs">2</div> 
                Payment Method
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 relative z-10">
                <div 
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center justify-center gap-2 text-center ${paymentMethod === 'card' ? 'border-[#b000ff] bg-[#b000ff]/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <CreditCard size={24} className={paymentMethod === 'card' ? 'text-[#b000ff]' : 'text-white/50'} />
                  <span className="font-bold text-sm">Credit Card</span>
                </div>
                <div 
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center justify-center gap-2 text-center ${paymentMethod === 'upi' ? 'border-[#b000ff] bg-[#b000ff]/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <Smartphone size={24} className={paymentMethod === 'upi' ? 'text-[#b000ff]' : 'text-white/50'} />
                  <span className="font-bold text-sm">UPI / Razorpay</span>
                </div>
                <div 
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center justify-center gap-2 text-center ${paymentMethod === 'cod' ? 'border-[#b000ff] bg-[#b000ff]/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <Banknote size={24} className={paymentMethod === 'cod' ? 'text-[#b000ff]' : 'text-white/50'} />
                  <span className="font-bold text-sm">Cash on Delivery</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {paymentMethod === 'card' ? (
                  <motion.div 
                    key="card"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 relative z-10"
                  >
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Card Number</label>
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors font-mono" 
                        value={cardData.number} onChange={e => setCardData({...cardData, number: e.target.value})} required={paymentMethod === 'card'} />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors font-mono" 
                          value={cardData.expiry} onChange={e => setCardData({...cardData, expiry: e.target.value})} required={paymentMethod === 'card'} />
                      </div>
                      <div>
                        <label className="block text-white/50 text-xs uppercase tracking-widest mb-2 font-bold">CVC</label>
                        <input type="text" placeholder="123" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors font-mono" 
                          value={cardData.cvc} onChange={e => setCardData({...cardData, cvc: e.target.value})} required={paymentMethod === 'card'} />
                      </div>
                    </div>
                  </motion.div>
                ) : paymentMethod === 'upi' ? (
                  <motion.div 
                    key="upi"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-8 border border-[#00f0ff]/30 bg-[#00f0ff]/5 rounded-xl text-center relative z-10"
                  >
                    <p className="text-[#00f0ff] font-bold mb-2">Razorpay Secured Gateway</p>
                    <p className="text-white/60 text-sm">You will be redirected to Razorpay to complete your UPI/Netbanking payment securely after clicking Pay.</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="cod"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-8 border border-[#ff5e00]/30 bg-[#ff5e00]/5 rounded-xl text-center relative z-10"
                  >
                    <p className="text-[#ff5e00] font-bold mb-2">Pay on Delivery</p>
                    <p className="text-white/60 text-sm">You can pay via Cash or UPI when the delivery executive brings your signature scent.</p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="glass-panel-glow p-8 lg:p-10 sticky top-32">
              <h2 className="text-2xl font-black mb-8">Summary</h2>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-4 scrollbar-hide">
                {items.map(item => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center relative border border-white/10 flex-shrink-0">
                      <span className="absolute -top-2 -right-2 bg-white text-black text-xs w-6 h-6 flex items-center justify-center rounded-full font-black">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-lg leading-tight">{item.name}</p>
                      <p className="text-white/50 text-xs uppercase tracking-widest mt-1">{item.size}</p>
                    </div>
                    <span className="font-bold text-lg">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Coupon Section */}
              <div className="mb-8">
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Discount Code (e.g. BINMASUD10)" 
                    className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[#00f0ff] uppercase"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button 
                    type="button" 
                    onClick={handleApplyCoupon}
                    className="bg-white/10 hover:bg-white/20 px-4 rounded-xl font-bold transition-colors text-sm"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-red-400 text-xs mt-2">{couponError}</p>}
                {couponCode && <p className="text-green-400 text-xs mt-2 flex items-center gap-1"><Tag size={12}/> Coupon {couponCode} applied successfully!</p>}
              </div>

              <div className="space-y-4 border-t border-white/10 pt-8 mb-8">
                <div className="flex justify-between text-white/60 font-bold">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#00f0ff] font-bold">
                    <span>Discount ({couponCode})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-white/60 font-bold">
                  <span>Shipping & Handling</span>
                  {shipping === 0 ? (
                    <span className="text-[#00f0ff] uppercase text-xs tracking-widest">Free</span>
                  ) : (
                    <span>₹{shipping}</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-end mb-10">
                <span className="text-xl font-bold">Total Pay</span>
                <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                  ₹{total}
                </span>
              </div>

              <button type="submit" disabled={loading} className="btn-neon w-full flex justify-center items-center gap-2 !py-5 text-lg">
                {loading ? 'Processing Securely...' : <>Place Order (₹{total}) <ArrowRight size={20} /></>}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-white/30 text-xs uppercase tracking-widest font-bold">
                <Lock size={12} /> SSL Secured Checkout
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
