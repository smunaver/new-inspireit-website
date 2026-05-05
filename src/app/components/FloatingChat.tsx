'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

type Message = {
  id: string;
  role: 'bot' | 'user';
  text: string;
};

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'chat' | 'enquiry'>('chat');
  
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'bot', 
      text: '👋 Hi there! Welcome to Inspireit IT Solutions. How can I help you today?' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', mobile: '', service: '', agreed: true });
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (open) scrollToBottom();
  }, [messages, isTyping, isScanning, open]);

  const handleSend = async (text: string = inputValue) => {
    if (!text.trim() && !file) return;

    let attachmentData = null;
    if (file) {
      setIsScanning(true);
      // Simulate Futuristic Scan
      await new Promise(r => setTimeout(r, 2500));
      
      const reader = new FileReader();
      attachmentData = await new Promise((resolve) => {
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file!);
      });
      setIsScanning(false);
    }

    const userMsg: Message = { 
      id: Date.now().toString(), 
      role: 'user', 
      text: text || `📎 Attachment: ${file?.name}` 
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    const currentFile = file;
    setFile(null);
    setIsTyping(true);

    try {
      const res = await fetch('/api/bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [...messages, userMsg],
          hasAttachment: !!currentFile
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'bot', text: data.text }]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'bot', text: "I'm online but having a bit of trouble connecting. Try again?" }]);
    } finally {
      setIsTyping(false);
    }

    // Handle sending attachment to admin via API if needed
    if (currentFile && attachmentData) {
       await fetch('/api/chat', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({
           name: 'Chat Guest',
           mobile: 'Attachment Sent',
           service: 'File Upload',
           chatHistory: [{ role: 'user', text: `FILE: ${currentFile.name}` }],
           attachment: attachmentData,
           filename: currentFile.name
         })
       });
    }
  };

  const submitEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    try {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, chatHistory: messages })
      });
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'bot', text: `Thanks ${formData.name}! We've received your request and will be in touch shortly.` }]);
      setView('chat');
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <>
      {/* Toggle button - LEFT SIDE */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 left-4 sm:left-6 z-50 w-16 h-16 rounded-[22px] flex items-center justify-center transition-all duration-500 active:scale-90 group shadow-[0_0_40px_rgba(var(--primary),0.3)] ${
          open 
            ? 'bg-white border border-black/5 text-black rotate-90' 
            : 'bg-gradient-to-br from-[#A855F7] to-[#7C3AED] text-white hover:scale-110 hover:-translate-y-1'
        }`}
      >
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 z-10">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-purple-600 border-2 border-white"></span>
          </span>
        )}
        <Icon name={open ? 'XMarkIcon' : 'ChatBubbleLeftRightIcon'} size={28} />
      </button>

      {/* Chat Window - LEFT SIDE */}
      {open && (
        <div className="fixed bottom-24 left-4 sm:left-6 z-50 w-[min(400px,calc(100vw-2rem))] h-[600px] max-h-[calc(100vh-8rem)] bg-white rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden border border-black/5 animate-in slide-in-from-left-10 fade-in duration-500">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-black/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
                <Icon name="SparklesIcon" size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] text-purple-600 uppercase font-900 tracking-wider flex items-center gap-1.5">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                   InspireIT Virtual Assistant
                </span>
                <span className="text-[9px] text-black/40 font-700 uppercase tracking-widest">Active & Online</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-2 hover:bg-black/5 rounded-xl transition-colors">
               <Icon name="MinusIcon" size={20} className="text-black/40" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white scroll-smooth">
            {view === 'chat' && messages.map((msg) => (
              <div key={msg.id} className="space-y-4">
                <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-5 rounded-[2rem] text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#A855F7] text-white rounded-tr-none' 
                      : 'bg-white text-black/80 rounded-tl-none border border-black/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
                {msg.id === '1' && messages.length === 1 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {['Services', 'Address', 'Call Us'].map((btn) => (
                      <button 
                        key={btn}
                        onClick={() => btn === 'Services' ? setView('enquiry') : handleSend(btn)}
                        className="bg-white text-purple-600 border border-purple-100 px-4 py-2 rounded-full text-xs font-700 hover:bg-purple-50 transition-all shadow-sm"
                      >
                        {btn}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {view === 'enquiry' && (
              <form onSubmit={submitEnquiry} className="space-y-4 animate-in fade-in zoom-in duration-300">
                <input required type="text" placeholder="Your Name" className="w-full bg-[#F3F4F6] border-none rounded-2xl py-4 px-6 text-sm text-gray-900 placeholder:text-gray-400 outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input required type="tel" placeholder="Mobile Number" className="w-full bg-[#F3F4F6] border-none rounded-2xl py-4 px-6 text-sm text-gray-900 placeholder:text-gray-400 outline-none" onChange={(e) => setFormData({...formData, mobile: e.target.value})} />
                <select
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-[#F3F4F6] border-none rounded-2xl py-4 px-6 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                >
                  <option value="" className="text-gray-400">Select Service</option>
                  <option value="Computer Repair & Services" className="text-gray-900">Computer Repair & Services</option>
                  <option value="Laptop Repair & Services" className="text-gray-900">Laptop Repair & Services</option>
                  <option value="IT Enabled Services" className="text-gray-900">IT Enabled Services</option>
                  <option value="IT Infrastructure Solution Providers" className="text-gray-900">IT Infrastructure Solution Providers</option>
                  <option value="Devops Services" className="text-gray-900">Devops Services</option>
                </select>
                <button type="submit" disabled={formSubmitting} className="w-full bg-[#A855F7] text-white py-4 rounded-2xl font-bold hover:opacity-90 transition-opacity">
                  {formSubmitting ? 'Sending...' : 'Submit Enquiry'}
                </button>
                <button type="button" onClick={() => setView('chat')} className="w-full text-black/40 text-sm hover:text-black">Cancel</button>
              </form>
            )}
            
            {isScanning && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-purple-100 shadow-sm flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                  <span className="text-[10px] font-900 text-purple-600 uppercase tracking-widest animate-pulse">Scanning Attachment...</span>
                </div>
              </div>
            )}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-50 px-4 py-3 rounded-full flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-bounce delay-100" />
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-bounce delay-200" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Footer Input Area */}
          <div className="p-6 bg-white space-y-4 border-t border-black/5">
            {/* Quick Actions Bar */}
            <div className="flex flex-col gap-3 mb-2">
              <button 
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-assessment', { detail: { startAtBooking: true } }));
                }}
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-2xl text-xs font-900 uppercase tracking-widest hover:scale-[1.02] transition-all shadow-lg shadow-primary/20 border border-primary/20"
              >
                <Icon name="CalendarIcon" size={16} />
                Free Consultation Call
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setView('enquiry')}
                  className="flex items-center justify-center gap-2 bg-purple-50 text-[#A855F7] py-3 rounded-2xl text-xs font-900 uppercase tracking-widest hover:bg-purple-100 transition-all border border-purple-100"
                >
                  <Icon name="ClipboardDocumentListIcon" size={16} />
                  Enquire
                </button>
                <a 
                  href="https://wa.me/919880471863" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-50 text-green-600 py-3 rounded-2xl text-xs font-900 uppercase tracking-widest hover:bg-green-100 transition-all border border-green-100"
                >
                  <Icon name="ChatBubbleLeftRightIcon" size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            {file && !isScanning && (
              <div className="p-3 bg-purple-50 border border-purple-100 rounded-2xl flex items-center justify-between animate-in fade-in zoom-in duration-300">
                <div className="flex items-center gap-3">
                  <Icon name="DocumentIcon" size={18} className="text-purple-600" />
                  <span className="text-xs font-700 text-black truncate max-w-[200px]">{file.name}</span>
                </div>
                <button onClick={() => setFile(null)} className="text-black/40 hover:text-red-500">
                  <Icon name="XMarkIcon" size={16} />
                </button>
              </div>
            )}

            <div className="relative bg-[#F3F4F6] rounded-[2rem] p-1.5 flex items-center shadow-inner">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Enter message"
                className="flex-1 bg-transparent py-3 pl-4 text-sm text-black placeholder:text-black/30 outline-none"
              />
              <button 
                onClick={() => handleSend()}
                className="p-3 text-gray-400 hover:text-purple-600 transition-colors"
              >
                <Icon name="PaperAirplaneIcon" size={24} className="-rotate-12" />
              </button>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <button className="text-gray-300 hover:text-gray-500 transition-colors">
                <Icon name="FaceSmileIcon" size={26} />
              </button>
              <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <label htmlFor="file-upload" className="text-gray-300 hover:text-purple-500 cursor-pointer transition-colors">
                <Icon name="PaperClipIcon" size={26} className="-rotate-45" />
              </label>
            </div>
          </div>
        </div>
      )}
    </>
  );
}