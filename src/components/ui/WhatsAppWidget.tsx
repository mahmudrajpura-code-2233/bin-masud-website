'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, User } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const message = "Hello Bin Masud team, I need help finding my signature scent!";
  
  const contacts = [
    { name: "Support Agent 1", phone: "919316514547" },
    { name: "Support Agent 2", phone: "917802993283" }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 bg-[#0a0710] border border-[#25D366]/30 p-4 rounded-2xl shadow-[0_10px_40px_rgba(37,211,102,0.2)] w-64 backdrop-blur-xl"
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-white font-bold flex items-center gap-2">
                <MessageCircle size={16} className="text-[#25D366]" /> Live Support
              </h4>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-2">
              {contacts.map((contact, idx) => (
                <a
                  key={idx}
                  href={`https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full p-3 rounded-xl bg-white/5 hover:bg-[#25D366]/20 transition-colors group border border-white/5 hover:border-[#25D366]/50"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <User size={14} />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">{contact.name}</p>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest">Available Now</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:scale-110 hover:shadow-[0_0_30px_rgba(37,211,102,0.8)] transition-all duration-300 relative outline-none"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ y: -5 }}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        {/* Ping animation effect */}
        {!isOpen && <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>}
      </motion.button>
    </div>
  );
}
