'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Phone } from 'lucide-react';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: 'Namaskar! Welcome to Bin Masud Attar. I am your AI Scent Expert. Aap kisi bhi bhasha (English, Hindi, Gujarati) mein sawal pooch sakte hain. How can I help you today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      const data = await res.json();
      
      setMessages(prev => [...prev, { sender: 'ai', text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'ai', text: 'Sorry, I am facing a network issue. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] w-[350px] sm:w-[400px] h-[500px] flex flex-col overflow-hidden border border-white/20"
          >
            {/* Chat Header */}
            <div className="bg-[#5c6bc0] px-4 py-3 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1 relative">
                  <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#ff007f] to-[#b000ff] flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h3 className="font-bold text-sm">Bin Masud AI Assistant</h3>
                  <p className="text-[10px] text-white/80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 border border-white/30 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors text-xs font-bold">
                  <Phone size={12} /> Call
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1.5 rounded-full transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 bg-[#f0f2f5] p-4 overflow-y-auto flex flex-col gap-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-full bg-[#5c6bc0] text-white flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                      <Bot size={12} />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm shadow-sm ${msg.sender === 'user' ? 'bg-[#e7f8f0] text-gray-800 rounded-tr-none border border-[#25d366]/20' : 'bg-white text-gray-800 rounded-tl-none border border-gray-200'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-6 h-6 rounded-full bg-[#5c6bc0] text-white flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <Bot size={12} />
                  </div>
                  <div className="bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-gray-200 flex items-center gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-3 bg-white border-t border-gray-200">
              <form onSubmit={handleSend} className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type a message..." 
                  className="flex-1 bg-white border border-gray-300 text-gray-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#5c6bc0] focus:ring-1 focus:ring-[#5c6bc0]"
                />
                <button 
                  type="submit" 
                  disabled={!inputValue.trim()}
                  className={`p-2.5 rounded-full flex items-center justify-center transition-colors ${inputValue.trim() ? 'bg-[#ff7043] text-white hover:bg-[#f4511e]' : 'bg-[#ffe0d2] text-[#ff7043] cursor-not-allowed'}`}
                >
                  <Send size={16} className={inputValue.trim() ? 'ml-1' : ''} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#ff7043] to-[#f4511e] text-white shadow-[0_0_20px_rgba(255,112,67,0.5)] hover:scale-110 hover:shadow-[0_0_30px_rgba(255,112,67,0.8)] transition-all duration-300 relative outline-none"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ y: -5 }}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
        {!isOpen && <span className="absolute inset-0 rounded-full border-2 border-[#ff7043] animate-ping opacity-75"></span>}
      </motion.button>
    </div>
  );
}
