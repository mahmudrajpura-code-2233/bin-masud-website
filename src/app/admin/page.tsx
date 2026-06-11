/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import { Users, Package, ShoppingBag, DollarSign, Activity, Edit2, Check, X, PlusCircle, Trash2, AlertCircle, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'next/navigation';

const generateEmptyRevenueData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    data.push({ name: months[d.getMonth()], revenue: 0, fullKey: `${months[d.getMonth()]} ${d.getFullYear()}` });
  }
  return data;
};

export default function AdminDashboard() {
  const { user, token, isAuthenticated } = useUserStore();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'inventory' | 'customers' | 'add'>('overview');
  
  const [stats, setStats] = useState({
    totalUsers: 142,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [newCat, setNewCat] = useState({ name: '', description: '' });
  const [isSubmittingCat, setIsSubmittingCat] = useState(false);

  const [newProduct, setNewProduct] = useState({ name: '', description: '', categoryId: '', price: 250, stock: 100, images: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [orderFilter, setOrderFilter] = useState('ALL');
  const [revenueData, setRevenueData] = useState<any[]>(generateEmptyRevenueData());
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editImage, setEditImage] = useState<string>('');

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!isAuthenticated || (user?.role !== 'admin' && user?.role !== 'ADMIN')) {
      router.push('/');
      return;
    }

    fetch('/api/products').then(res => res.json()).then(data => {
      if (Array.isArray(data.products || data)) {
        const prods = data.products || data;
        setProducts(prods);
        setStats(s => ({ ...s, totalProducts: prods.length }));
        setLowStockProducts(prods.filter((p: any) => p.stock < 10));
      }
    });

    fetch('/api/categories').then(res => res.json()).then(data => {
      if (Array.isArray(data)) {
        setCategories(data);
        if (data.length > 0) {
          setNewProduct(prev => ({ ...prev, categoryId: data[0].id }));
        }
      }
    });

    fetch('/api/orders?admin=true', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()).then(data => {
      if (Array.isArray(data)) {
        const sorted = data.sort((a:any, b:any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setOrders(sorted);
        const rev = data.reduce((sum: number, o: any) => sum + (o.totalAmount || o.total || 0), 0);
        setStats(s => ({ ...s, totalOrders: data.length, totalRevenue: rev, pendingOrders: data.filter((o:any) => o.status === 'PROCESSING').length }));
        
        // Aggregate Customers
        const custMap = new Map();
        
        // Aggregate Revenue
        const revData = generateEmptyRevenueData();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        data.forEach((o:any) => {
          const emailKey = o.user?.email || 'guest';
          const name = o.user?.name || o.customer || 'Guest';
          const totalSpent = o.totalAmount || o.total || 0;
          
          if (!custMap.has(emailKey)) {
            custMap.set(emailKey, { name, email: emailKey, orders: 1, totalSpent });
          } else {
            const c = custMap.get(emailKey);
            custMap.set(emailKey, { ...c, orders: c.orders + 1, totalSpent: c.totalSpent + totalSpent });
          }

          if (o.createdAt && o.status !== 'CANCELLED') {
            const d = new Date(o.createdAt);
            const key = `${months[d.getMonth()]} ${d.getFullYear()}`;
            const targetMonth = revData.find(r => r.fullKey === key);
            if (targetMonth) {
              targetMonth.revenue += totalSpent;
            }
          }
        });
        setCustomers(Array.from(custMap.values()));
        setRevenueData(revData);
      }
    });
  }, [isAuthenticated, user, token, router]);

  const handleUpdateOrderStatus = async (id: string, newStatus: string) => {
    try {
      await fetch('/api/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ id, status: newStatus })
      });
      setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    } catch (e) {
      alert('Failed to update status');
    }
  };

  const handleEditClick = (product: any) => {
    setEditingId(product.id);
    setEditPrice(product.price);
    setEditImage(product.images?.[0] || '');
  };

  const handleSaveEdit = async (id: string) => {
    try {
      const payload = { id, price: editPrice, images: editImage ? [editImage] : [] };
      await fetch('/api/products', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      setProducts(products.map(p => p.id === id ? { ...p, price: editPrice, images: payload.images } : p));
      setEditingId(null);
    } catch (e) {
      alert('Failed to update product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if(!confirm('Are you sure?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, { 
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
        setStats(s => ({ ...s, totalProducts: s.totalProducts - 1 }));
      }
    } catch (e) {
      alert('Failed to delete');
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingCat(true);
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newCat)
      });
      if (res.ok) {
        const cat = await res.json();
        setCategories([...categories, cat]);
        setNewCat({ name: '', description: '' });
        if (!newProduct.categoryId) {
          setNewProduct(prev => ({ ...prev, categoryId: cat.id }));
        }
      } else {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to add category');
      }
    } catch(e) {
      alert('Failed to add category');
    } finally {
      setIsSubmittingCat(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if(!confirm('Are you sure you want to delete this category?')) return;
    try {
      const res = await fetch(`/api/categories/${id}`, { 
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setCategories(categories.filter(c => c.id !== id));
      } else {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to delete category');
      }
    } catch(e) {
      alert('Failed to delete');
    }
  };

  const handleToggleStock = async (product: any) => {
    const newStock = product.stock === 0 ? 100 : 0;
    try {
      await fetch('/api/products', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ id: product.id, stock: newStock })
      });
      setProducts(products.map(p => p.id === product.id ? { ...p, stock: newStock } : p));
    } catch (e) {
      alert('Failed to update stock');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        ...newProduct,
        images: newProduct.images ? [newProduct.images] : []
      };
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const prod = await res.json();
        setProducts([prod, ...products]);
        setStats(s => ({ ...s, totalProducts: s.totalProducts + 1 }));
        setNewProduct({ name: '', description: '', categoryId: categories[0]?.id || '', price: 250, stock: 100, images: '' });
        setActiveTab('inventory');
        alert('Product Live!');
      } else {
        alert('Failed to add product. Please make sure all fields are filled correctly.');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while adding the product.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredOrders = orderFilter === 'ALL' ? orders : orders.filter(o => o.status === orderFilter);

  return (
    <div className="bg-[#030108] min-h-screen pt-32 pb-20 relative text-white">
      <Navbar />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="font-display font-black text-4xl mb-2 tracking-tighter">ADMIN <span className="text-gradient-neon">COMMAND CENTER</span></h1>
            <p className="text-white/50 text-sm tracking-widest uppercase">System Analytics & Fulfillment</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-8 border-b border-white/10 pb-4">
          <button onClick={() => setActiveTab('overview')} className={`uppercase tracking-widest text-sm font-bold px-4 py-2 transition-all ${activeTab === 'overview' ? 'text-[#00f0ff] border-b-2 border-[#00f0ff]' : 'text-white/50 hover:text-white'}`}>
            Overview
          </button>
          <button onClick={() => setActiveTab('orders')} className={`uppercase tracking-widest text-sm font-bold px-4 py-2 transition-all flex items-center gap-2 ${activeTab === 'orders' ? 'text-[#ff5e00] border-b-2 border-[#ff5e00]' : 'text-white/50 hover:text-white'}`}>
            Orders {stats.pendingOrders > 0 && <span className="bg-[#ff5e00] text-white text-[10px] px-2 py-0.5 rounded-full">{stats.pendingOrders}</span>}
          </button>
          <button onClick={() => setActiveTab('customers')} className={`uppercase tracking-widest text-sm font-bold px-4 py-2 transition-all ${activeTab === 'customers' ? 'text-[#b000ff] border-b-2 border-[#b000ff]' : 'text-white/50 hover:text-white'}`}>
            Customers
          </button>
          <button onClick={() => setActiveTab('inventory')} className={`uppercase tracking-widest text-sm font-bold px-4 py-2 transition-all ${activeTab === 'inventory' ? 'text-[#ff007f] border-b-2 border-[#ff007f]' : 'text-white/50 hover:text-white'}`}>
            Inventory
          </button>
          <button onClick={() => setActiveTab('add')} className={`uppercase tracking-widest text-sm font-bold px-4 py-2 transition-all flex items-center gap-2 ${activeTab === 'add' ? 'text-white border-b-2 border-white' : 'text-white/50 hover:text-white'}`}>
            <PlusCircle size={16} /> Add Product
          </button>
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Top Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="glass-panel p-6 border-l-4 border-l-[#ff007f]">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[#ff007f]/20 rounded-xl"><DollarSign className="text-[#ff007f]" size={24}/></div>
                  <TrendingUp className="text-[#ff007f]/50" size={20}/>
                </div>
                <h3 className="text-3xl font-black mb-1">₹{stats.totalRevenue.toLocaleString()}</h3>
                <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Total Revenue</p>
              </div>

              <div className="glass-panel p-6 border-l-4 border-l-[#00f0ff]">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[#00f0ff]/20 rounded-xl"><ShoppingBag className="text-[#00f0ff]" size={24}/></div>
                  <Activity className="text-[#00f0ff]/50" size={20}/>
                </div>
                <h3 className="text-3xl font-black mb-1">{stats.totalOrders}</h3>
                <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Total Orders</p>
              </div>

              <div className="glass-panel p-6 border-l-4 border-l-[#b000ff]">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[#b000ff]/20 rounded-xl"><Package className="text-[#b000ff]" size={24}/></div>
                </div>
                <h3 className="text-3xl font-black mb-1">{stats.totalProducts}</h3>
                <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Products Active</p>
              </div>

              <div className="glass-panel p-6 border-l-4 border-l-[#ff5e00]">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-[#ff5e00]/20 rounded-xl"><Users className="text-[#ff5e00]" size={24}/></div>
                </div>
                <h3 className="text-3xl font-black mb-1">{customers.length}</h3>
                <p className="text-white/50 text-xs uppercase tracking-widest font-bold">Total Customers</p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
              <div className="glass-panel p-4 md:p-8">
                <h2 className="text-xl font-bold mb-6">Revenue Growth (6 Months)</h2>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                      <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="revenue" stroke="#ff007f" strokeWidth={3} dot={{ fill: '#ff007f', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-panel p-4 md:p-8">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><AlertCircle className="text-[#ff5e00]" /> Low Stock Alerts</h2>
                <div className="space-y-4">
                  {lowStockProducts.length === 0 ? (
                    <p className="text-white/50 text-sm">All products are well stocked.</p>
                  ) : (
                    lowStockProducts.map((p, i) => (
                      <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4">
                        <div>
                          <p className="font-bold text-[#00f0ff]">{p.name}</p>
                          <p className="text-xs text-white/50">ID: {p.id}</p>
                        </div>
                        <span className={`font-bold px-3 py-1 rounded-full text-xs ${p.stock === 0 ? 'bg-red-500/20 text-red-500' : 'bg-orange-500/20 text-orange-500'}`}>
                          {p.stock} Left
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ORDERS MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="glass-panel p-4 md:p-8 min-h-[600px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <h2 className="text-xl font-bold flex items-center gap-2">Order Management</h2>
              
              <div className="flex gap-2">
                {['ALL', 'PROCESSING', 'PACKED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED', 'CANCELLED'].map(status => (
                  <button 
                    key={status}
                    onClick={() => setOrderFilter(status)}
                    className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border transition-colors ${
                      orderFilter === status ? 'bg-white text-black border-white' : 'border-white/20 text-white/50 hover:border-white/50'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/50 uppercase tracking-widest text-[10px]">
                    <th className="pb-4 px-4 font-bold">Order ID</th>
                    <th className="pb-4 px-4 font-bold">Customer & Shipping</th>
                    <th className="pb-4 px-4 font-bold">Date</th>
                    <th className="pb-4 px-4 font-bold">Total</th>
                    <th className="pb-4 px-4 font-bold">Status Update</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-white/30">No orders found for this filter.</td>
                    </tr>
                  )}
                  {filteredOrders.map((order, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-mono text-sm">{order.id}</td>
                      <td className="py-4 px-4">
                        <p className="font-bold text-sm">{order.user?.name || order.customer || order.name || 'Guest'}</p>
                        <p className="text-[10px] text-white/50 mt-1 max-w-[200px]">
                          {(() => {
                            let addr: any = { street: order.street, city: order.city, state: order.state, zipCode: order.zipCode };
                            if (typeof order.shippingAddress === 'string') {
                              try { addr = JSON.parse(order.shippingAddress); } catch(e) {}
                            } else if (order.shippingAddress) {
                              addr = order.shippingAddress;
                            }
                            return `${addr.street || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.zipCode || ''}`;
                          })()}
                        </p>
                        {order.orderNotes && (
                          <p className="text-[10px] text-[#ff007f] mt-1 p-1 bg-[#ff007f]/10 rounded border border-[#ff007f]/20">Note: {order.orderNotes}</p>
                        )}
                      </td>
                      <td className="py-4 px-4 text-xs text-white/70">
                        {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'Today'}
                      </td>
                      <td className="py-4 px-4 font-bold">₹{order.totalAmount || order.total || 0}</td>
                      <td className="py-4 px-4">
                        <select 
                          value={order.status || 'PROCESSING'}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className={`text-xs font-bold uppercase tracking-widest px-3 py-2 rounded-lg border outline-none ${
                            order.status === 'DELIVERED' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                            order.status === 'PROCESSING' ? 'bg-[#ff5e00]/20 text-[#ff5e00] border-[#ff5e00]/30' :
                            'bg-[#00f0ff]/20 text-[#00f0ff] border-[#00f0ff]/30'
                          }`}
                        >
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="PACKED">PACKED</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="OUT FOR DELIVERY">OUT FOR DELIVERY</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {activeTab === 'customers' && (
          <div className="glass-panel p-4 md:p-8 min-h-[600px]">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">Customer Database <span className="text-xs text-white/50 font-normal ml-4 uppercase tracking-widest">({customers.length} Users)</span></h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/50 uppercase tracking-widest text-[10px]">
                    <th className="pb-4 px-4 font-bold">Customer Name</th>
                    <th className="pb-4 px-4 font-bold">Email</th>
                    <th className="pb-4 px-4 font-bold text-center">Total Orders</th>
                    <th className="pb-4 px-4 font-bold text-right">Lifetime Value</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((cust, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-bold text-sm flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-[#b000ff]">{cust.name.charAt(0)}</div>
                        {cust.name}
                      </td>
                      <td className="py-4 px-4 text-xs text-white/70">{cust.email}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold">{cust.orders}</span>
                      </td>
                      <td className="py-4 px-4 font-black text-right text-[#00f0ff]">₹{cust.totalSpent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {/* INVENTORY TAB */}
        {activeTab === 'inventory' && (
          <div className="glass-panel p-4 md:p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">Inventory & Rate Management <span className="text-xs text-white/50 font-normal ml-4 uppercase tracking-widest">({products.length} Items)</span></h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/50 uppercase tracking-widest text-xs">
                    <th className="pb-4 px-4 font-bold">Product ID</th>
                    <th className="pb-4 px-4 font-bold">Attar Name</th>
                    <th className="pb-4 px-4 font-bold">Category</th>
                    <th className="pb-4 px-4 font-bold">Stock</th>
                    <th className="pb-4 px-4 font-bold">Rate (₹)</th>
                    <th className="pb-4 px-4 font-bold">Image URL</th>
                    <th className="pb-4 px-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 px-4 font-mono text-sm text-white/60">{product.id}</td>
                      <td className="py-4 px-4 font-bold">{product.name}</td>
                      <td className="py-4 px-4 text-sm text-[#b000ff] font-medium">{product.category && typeof product.category === 'object' ? product.category.name : (product.category || 'Premium')}</td>
                      <td className="py-4 px-4 text-sm font-bold">
                        {product.stock === 0 ? (
                          <span className="text-red-500 bg-red-500/10 px-2 py-1 rounded text-xs tracking-widest uppercase">Out of Stock</span>
                        ) : (
                          `${product.stock} Units`
                        )}
                      </td>
                      
                      <td className="py-4 px-4">
                        {editingId === product.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-white/50">₹</span>
                            <input 
                              type="number" 
                              value={editPrice} 
                              onChange={(e) => setEditPrice(Number(e.target.value))}
                              className="w-20 bg-black/50 border border-[#ff007f] rounded px-2 py-1 text-white outline-none"
                              autoFocus
                            />
                          </div>
                        ) : (
                          <span className="font-bold text-[#00f0ff]">₹{product.price}</span>
                        )}
                      </td>
                      
                      <td className="py-4 px-4">
                        {editingId === product.id ? (
                          <input 
                            type="text" 
                            value={editImage} 
                            placeholder="Image URL"
                            onChange={(e) => setEditImage(e.target.value)}
                            className="w-32 bg-black/50 border border-[#ff007f] rounded px-2 py-1 text-white outline-none text-xs"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center overflow-hidden border border-white/10">
                            {product.images?.[0] ? <img src={product.images[0]} alt="prod" className="w-full h-full object-cover" /> : <span className="text-[10px] text-white/30">N/A</span>}
                          </div>
                        )}
                      </td>
                      
                      <td className="py-4 px-4 text-right">
                        {editingId === product.id ? (
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => handleSaveEdit(product.id)} className="text-green-400 hover:text-green-300 transition-colors p-1 bg-green-400/10 rounded">
                              <Check size={16} />
                            </button>
                            <button onClick={() => setEditingId(null)} className="text-red-400 hover:text-red-300 transition-colors p-1 bg-red-400/10 rounded">
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => handleToggleStock(product)} className={`text-xs uppercase tracking-widest transition-colors font-bold flex items-center justify-end gap-1 ${product.stock === 0 ? 'text-green-500 hover:text-green-400' : 'text-orange-500 hover:text-orange-400'}`} title={product.stock === 0 ? "Mark In Stock" : "Mark Out of Stock"}>
                              <AlertCircle size={14} /> {product.stock === 0 ? 'IN STOCK' : 'OUT'}
                            </button>
                            <button onClick={() => handleEditClick(product)} className="text-xs uppercase tracking-widest text-[#00f0ff] hover:text-white transition-colors font-bold flex items-center justify-end gap-1">
                              <Edit2 size={14} /> EDIT
                            </button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="text-xs uppercase tracking-widest text-[#ff007f] hover:text-white transition-colors font-bold flex items-center justify-end gap-1">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {/* ADD PRODUCT & CATEGORY TAB */}
        {activeTab === 'add' && (
          <div className="flex flex-col gap-8 max-w-2xl">
            
            {/* CATEGORY MANAGEMENT */}
            <div className="glass-panel p-4 md:p-8">
              <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                <PlusCircle className="text-[#00f0ff]" /> ADD NEW <span className="text-gradient-neon">CATEGORY</span>
              </h2>
              <form onSubmit={handleAddCategory} className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Category Name" value={newCat.name} onChange={e => setNewCat({...newCat, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" />
                  <input type="text" placeholder="Description (Optional)" value={newCat.description} onChange={e => setNewCat({...newCat, description: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#00f0ff] transition-colors" />
                </div>
                <button disabled={isSubmittingCat} type="submit" className="bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/50 px-6 py-2 rounded-xl font-bold uppercase tracking-widest hover:bg-[#00f0ff]/40 transition-colors">
                  {isSubmittingCat ? 'Adding...' : 'Add Category'}
                </button>
              </form>

              {/* LIST CATEGORIES */}
              <div className="border-t border-white/10 pt-6">
                <h3 className="text-sm text-white/50 font-bold uppercase tracking-widest mb-4">Existing Categories</h3>
                <div className="flex flex-wrap gap-3">
                  {categories.map(c => (
                    <div key={c.id} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                      <span className="text-sm font-bold">{c.name}</span>
                      <button onClick={() => handleDeleteCategory(c.id)} className="text-red-500 hover:text-red-400 p-1" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {categories.length === 0 && <span className="text-xs text-white/50">No categories found. Add one above.</span>}
                </div>
              </div>
            </div>

            {/* ADD PRODUCT FORM */}
            <div className="glass-panel p-4 md:p-8">
              <h2 className="text-2xl font-black mb-8 flex items-center gap-2">
                <PlusCircle className="text-[#ff007f]" /> ADD NEW <span className="text-gradient-neon">PRODUCT</span>
              </h2>
              <form onSubmit={handleAddProduct} className="space-y-6">
                <div>
                  <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Product Name</label>
                  <input required type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors" />
                </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Description</label>
                    <textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors" rows={3}></textarea>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Category</label>
                  <select value={newProduct.categoryId} onChange={e => setNewProduct({...newProduct, categoryId: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors">
                    {categories.length === 0 && <option value="">No categories available</option>}
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Price (₹)</label>
                    <input required type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Initial Stock</label>
                    <input required type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-white/50 text-xs uppercase tracking-widest font-bold mb-2">Custom Image URL (Optional)</label>
                  <input type="text" placeholder="/images/my_custom_image.png OR https://..." value={newProduct.images} onChange={e => setNewProduct({...newProduct, images: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-[#ff007f] transition-colors" />
                </div>
                <button disabled={isSubmitting || !newProduct.categoryId} type="submit" className="btn-neon w-full">
                  {isSubmitting ? 'Uploading...' : 'Publish Product'}
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
