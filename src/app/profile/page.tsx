/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import { useUserStore } from '@/store/userStore';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Package, Settings, LogOut, MapPin, Heart, Star, Plus, Trash2, RotateCcw, Truck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, token, isAuthenticated, logout, updateUser } = useUserStore();
  const { addItem } = useCartStore();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  // Address Form State
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ street: '', city: '', state: '', zipCode: '' });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (token) {
      // Fetch fresh user profile
      fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (!data.error) updateUser(data);
      })
      .catch(console.error);

      // Fetch user's orders
      fetch(`/api/orders`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setOrders(data);
        })
        .catch(err => console.error(err));
        
      // Fetch products for wishlist
      fetch(`/api/products`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setProducts(data);
        })
        .catch(err => console.error(err));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, token, router]);

  if (!isAuthenticated) return null;

  const wishlistProducts = products.filter(p => user?.wishlist?.includes(p.id));

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddr = { ...addressForm, id: Math.random().toString(36).substr(2, 9) };
    updateUser({ savedAddresses: [...(user?.savedAddresses || []), newAddr] });
    setShowAddressForm(false);
    setAddressForm({ street: '', city: '', state: '', zipCode: '' });
  };

  const handleDeleteAddress = (id: string) => {
    updateUser({ savedAddresses: user?.savedAddresses?.filter(a => a.id !== id) });
  };

  const handleRemoveFromWishlist = (id: string) => {
    updateUser({ wishlist: user?.wishlist?.filter(wId => wId !== id) });
  };

  const handleReorder = (order: any) => {
    order.items.forEach((item: any) => {
      addItem(item);
    });
    router.push('/checkout');
  };

  // Order Tracking Timeline Component
  const TrackingTimeline = ({ status }: { status: string }) => {
    const stages = ['RECEIVED', 'PACKED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED'];
    // Assuming PROCESSING maps to RECEIVED, others map directly. If status isn't in stages, fallback.
    const currentStatusStr = status === 'PROCESSING' ? 'RECEIVED' : status;
    const currentIndex = stages.indexOf(currentStatusStr) !== -1 ? stages.indexOf(currentStatusStr) : 0;

    return (
      <div className="mt-6 pt-6 border-t border-white/10">
        <h4 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6 flex items-center gap-2"><Truck size={14}/> Live Tracking</h4>
        <div className="relative">
          {/* Progress Bar Line */}
          <div className="absolute top-4 left-0 h-1 bg-white/10 w-full -z-10 rounded-full"></div>
          <div className="absolute top-4 left-0 h-1 bg-gradient-to-r from-[#00f0ff] to-[#ff007f] -z-10 rounded-full transition-all duration-1000" style={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}></div>
          
          <div className="flex justify-between">
            {stages.map((stage, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#120e1f] text-xs font-bold transition-all ${idx <= currentIndex ? 'bg-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.5)]' : 'bg-white/10 text-white/30'}`}>
                  {idx < currentIndex ? '✓' : idx + 1}
                </div>
                <span className={`text-[10px] mt-2 font-bold uppercase tracking-widest text-center w-20 ${idx <= currentIndex ? 'text-white' : 'text-white/30'}`}>{stage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative text-white">
      <Navbar />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Sidebar */}
          <div className="w-full md:w-1/4">
            <div className="glass-panel p-8 text-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#ff007f] p-1 mx-auto mb-4">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                  <User size={32} className="text-white/50" />
                </div>
              </div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-white/50 text-sm mt-1">{user?.email}</p>
              {(user?.role === 'admin' || user?.role === 'ADMIN') && (
                <Link href="/admin" className="inline-block mt-3 bg-[#ff007f]/20 hover:bg-[#ff007f]/40 text-[#ff007f] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full transition-colors">
                  Go to Admin Panel
                </Link>
              )}
            </div>

            <div className="glass-panel overflow-hidden">
              <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'orders' ? 'bg-white/10 text-[#00f0ff]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                <Package size={18} /> My Orders
              </button>
              <button onClick={() => setActiveTab('wishlist')} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'wishlist' ? 'bg-white/10 text-[#ff007f]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                <Heart size={18} /> Wishlist
              </button>
              <button onClick={() => setActiveTab('addresses')} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'addresses' ? 'bg-white/10 text-[#b000ff]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                <MapPin size={18} /> Addresses
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'reviews' ? 'bg-white/10 text-[#ff5e00]' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                <Star size={18} /> Reviews
              </button>
              <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
                <Settings size={18} /> Settings
              </button>
              <button onClick={() => { logout(); router.push('/'); }} className="w-full flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-widest text-red-500 hover:bg-red-500/10 transition-colors border-t border-white/5">
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full md:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* ORDERS TAB */}
                {activeTab === 'orders' && (
                  <div className="glass-panel p-8 min-h-[500px]">
                    <h2 className="text-2xl font-display font-black tracking-tighter mb-8">ORDER <span className="text-gradient-neon">HISTORY</span></h2>
                    
                    {orders.length === 0 ? (
                      <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/5">
                        <Package size={48} className="text-[#00f0ff]/50 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No orders yet</h3>
                        <p className="text-white/50 text-sm mb-6">You haven&apos;t placed any orders with us yet.</p>
                        <Link href="/shop" className="btn-neon inline-block">Start Shopping</Link>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {orders.slice().reverse().map((order: any) => (
                          <div key={order.id} className="border border-[#00f0ff]/20 bg-[#00f0ff]/5 p-6 rounded-2xl transition-all">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                              <div>
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="font-mono text-lg font-bold text-[#00f0ff]">{order.id}</span>
                                </div>
                                <p className="text-white/60 text-sm">Placed on {new Date(order.createdAt).toLocaleDateString()} • {order.items?.length || 0} Items</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <p className="font-black text-2xl">₹{order.totalAmount}</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                  <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)} className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors">
                                    {expandedOrder === order.id ? 'Hide Details' : 'Track Order'}
                                  </button>
                                  <button onClick={() => handleReorder(order)} className="text-[#00f0ff] hover:text-white border border-[#00f0ff]/50 hover:bg-[#00f0ff]/20 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1">
                                    <RotateCcw size={14} /> Re-Order
                                  </button>
                                </div>
                              </div>
                            </div>
                            
                            <AnimatePresence>
                              {expandedOrder === order.id && (
                                <motion.div 
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <TrackingTimeline status={order.status || 'PROCESSING'} />
                                  
                                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                                    <div>
                                      <h5 className="text-xs uppercase font-bold tracking-widest text-white/50 mb-3">Shipping Address</h5>
                                      <p className="text-sm">{user?.name}</p>
                                      <p className="text-sm text-white/70">
                                        {order.shippingAddress ? (
                                          (() => {
                                            try {
                                              const addr = JSON.parse(order.shippingAddress);
                                              return `${addr.street || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.zipCode || ''}`;
                                            } catch (e) { return order.shippingAddress; }
                                          })()
                                        ) : 'No address provided'}
                                      </p>
                                    </div>
                                    <div>
                                      <h5 className="text-xs uppercase font-bold tracking-widest text-white/50 mb-3">Items Ordered</h5>
                                      <div className="space-y-2">
                                        {order.items?.map((item:any, idx:number) => (
                                          <div key={idx} className="flex justify-between text-sm">
                                            <span>{item.quantity}x {item.product?.name || item.name} ({item.size})</span>
                                            <span>₹{item.price * item.quantity}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* WISHLIST TAB */}
                {activeTab === 'wishlist' && (
                  <div className="glass-panel p-8 min-h-[500px]">
                    <h2 className="text-2xl font-display font-black tracking-tighter mb-8">MY <span className="text-gradient-fire">WISHLIST</span></h2>
                    
                    {!user?.wishlist || user.wishlist.length === 0 ? (
                      <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/5">
                        <Heart size={48} className="text-[#ff007f]/50 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">Your wishlist is empty</h3>
                        <p className="text-white/50 text-sm mb-6">Save your favorite signature scents here.</p>
                        <Link href="/shop" className="btn-neon inline-block">Explore Attars</Link>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {wishlistProducts.map((product) => (
                          <div key={product.id} className="flex gap-4 p-4 border border-white/10 bg-white/5 rounded-xl hover:bg-white/10 transition-colors group">
                            <div className="w-20 h-20 rounded-lg bg-black/50 overflow-hidden relative border border-white/10 flex-shrink-0">
                              {(() => {
                                const catName = product.category && typeof product.category === 'object' ? product.category.name : (product.category || 'Premium');
                                const imgName = catName.toLowerCase() === 'premium' ? 'premium' : catName.toLowerCase() === 'oud' ? 'oud' : catName.toLowerCase() === 'rose' ? 'rose' : catName.toLowerCase() === 'sandal' ? 'sandal' : 'musk';
                                return <img src={`/images/${imgName}.png`} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              })()}
                            </div>
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="font-bold">{product.name}</h3>
                                <p className="text-xs text-[#ff007f] font-bold uppercase tracking-widest">{product.category && typeof product.category === 'object' ? product.category.name : (product.category || 'Premium')}</p>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <span className="font-bold">₹{product.price}</span>
                                <div className="flex gap-2">
                                  <Link href={`/shop/${product.id}`} className="p-2 bg-[#00f0ff]/20 text-[#00f0ff] rounded hover:bg-[#00f0ff] hover:text-black transition-colors">
                                    <ArrowRight size={16} />
                                  </Link>
                                  <button onClick={() => handleRemoveFromWishlist(product.id)} className="p-2 bg-red-500/20 text-red-500 rounded hover:bg-red-500 hover:text-white transition-colors">
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ADDRESSES TAB */}
                {activeTab === 'addresses' && (
                  <div className="glass-panel p-8 min-h-[500px]">
                    <div className="flex justify-between items-center mb-8">
                      <h2 className="text-2xl font-display font-black tracking-tighter">SAVED <span className="text-[#b000ff]">ADDRESSES</span></h2>
                      <button onClick={() => setShowAddressForm(!showAddressForm)} className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest bg-[#b000ff]/20 text-[#b000ff] px-4 py-2 rounded-full hover:bg-[#b000ff] hover:text-white transition-colors">
                        {showAddressForm ? 'Cancel' : <><Plus size={14} /> Add New</>}
                      </button>
                    </div>
                    
                    <AnimatePresence>
                      {showAddressForm && (
                        <motion.form 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          onSubmit={handleSaveAddress} 
                          className="mb-8 p-6 border border-[#b000ff]/50 bg-[#b000ff]/10 rounded-2xl overflow-hidden"
                        >
                          <div className="grid grid-cols-2 gap-6 mb-4">
                            <div className="col-span-2">
                              <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Street Address</label>
                              <input required type="text" value={addressForm.street} onChange={e => setAddressForm({...addressForm, street: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors" />
                            </div>
                            <div>
                              <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">City</label>
                              <input required type="text" value={addressForm.city} onChange={e => setAddressForm({...addressForm, city: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors" />
                            </div>
                            <div>
                              <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">State</label>
                              <input required type="text" value={addressForm.state} onChange={e => setAddressForm({...addressForm, state: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors" />
                            </div>
                            <div className="col-span-2">
                              <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">PIN Code</label>
                              <input required type="text" value={addressForm.zipCode} onChange={e => setAddressForm({...addressForm, zipCode: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#b000ff] transition-colors" />
                            </div>
                          </div>
                          <button type="submit" className="bg-[#b000ff] text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#9000cc] transition-colors w-full">Save Address</button>
                        </motion.form>
                      )}
                    </AnimatePresence>

                    {!user?.savedAddresses || user.savedAddresses.length === 0 ? (
                      <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/5">
                        <MapPin size={48} className="text-[#b000ff]/50 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No addresses saved</h3>
                        <p className="text-white/50 text-sm">Add an address for faster checkout.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {user.savedAddresses.map((addr) => (
                          <div key={addr.id} className="p-6 border border-white/10 bg-white/5 rounded-2xl relative group">
                            <button onClick={() => handleDeleteAddress(addr.id)} className="absolute top-4 right-4 text-white/30 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                              <Trash2 size={16} />
                            </button>
                            <div className="flex items-start gap-3">
                              <MapPin className="text-[#b000ff] flex-shrink-0 mt-1" size={20} />
                              <div>
                                <h4 className="font-bold mb-1">Home / Office</h4>
                                <p className="text-white/60 text-sm leading-relaxed">{addr.street}<br/>{addr.city}, {addr.state} {addr.zipCode}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* REVIEWS TAB */}
                {activeTab === 'reviews' && (
                  <div className="glass-panel p-8 min-h-[500px]">
                    <h2 className="text-2xl font-display font-black tracking-tighter mb-8">MY <span className="text-[#ff5e00]">REVIEWS</span></h2>
                    
                    {!user?.reviews || user.reviews.length === 0 ? (
                      <div className="text-center py-20 border border-white/5 rounded-2xl bg-white/5">
                        <Star size={48} className="text-[#ff5e00]/50 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No reviews yet</h3>
                        <p className="text-white/50 text-sm">Review products you&apos;ve purchased to help the cult.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Real reviews would map here */}
                      </div>
                    )}
                  </div>
                )}

                {/* SETTINGS TAB */}
                {activeTab === 'settings' && (
                  <div className="glass-panel p-8 min-h-[500px]">
                    <h2 className="text-2xl font-display font-black tracking-tighter mb-8">ACCOUNT <span className="text-white/50">SETTINGS</span></h2>
                    
                    <div className="space-y-6 max-w-lg">
                      <div>
                        <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Full Name</label>
                        <input type="text" value={user?.name || ''} onChange={(e) => updateUser({ name: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Email</label>
                        <input type="email" disabled value={user?.email || ''} className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white/50 cursor-not-allowed" />
                        <p className="text-[10px] text-red-400 mt-1">Email cannot be changed for security reasons.</p>
                      </div>
                      <button className="bg-white text-black px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors mt-4">Save Changes</button>
                    </div>
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
