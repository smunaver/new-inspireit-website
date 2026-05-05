'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

type Step = {
  id: number;
  question: string;
  options: { label: string; icon: string; value: string; score: number }[];
};

const STEPS: Step[] = [
  {
    id: 1,
    question: "What is your current team size?",
    options: [
      { label: "1-10 Employees", icon: "UserIcon", value: "small", score: 80 },
      { label: "11-50 Employees", icon: "UsersIcon", value: "medium", score: 60 },
      { label: "51-200 Employees", icon: "UserGroupIcon", value: "large", score: 40 },
      { label: "200+ Employees", icon: "BuildingOfficeIcon", value: "enterprise", score: 30 },
    ]
  },
  {
    id: 2,
    question: "How do you currently handle IT support?",
    options: [
      { label: "Internal Team", icon: "IdentificationIcon", value: "internal", score: 70 },
      { label: "Current Outsourced Partner", icon: "ArrowsRightLeftIcon", value: "outsourced", score: 85 },
      { label: "Ad-hoc (Break/Fix)", icon: "WrenchScrewdriverIcon", value: "adhoc", score: 40 },
      { label: "No formal support", icon: "NoSymbolIcon", value: "none", score: 20 },
    ]
  },
  {
    id: 3,
    question: "What is your primary infrastructure?",
    options: [
      { label: "100% Cloud", icon: "CloudIcon", value: "cloud", score: 90 },
      { label: "Hybrid (Cloud + On-prem)", icon: "ServerStackIcon", value: "hybrid", score: 70 },
      { label: "100% On-premise Servers", icon: "ComputerDesktopIcon", value: "onprem", score: 50 },
      { label: "Not sure", icon: "QuestionMarkCircleIcon", value: "unsure", score: 40 },
    ]
  },
  {
    id: 4,
    question: "What is your biggest IT frustration?",
    options: [
      { label: "Hidden Costs / Overspending", icon: "CurrencyDollarIcon", value: "costs", score: 60 },
      { label: "Slow Response Times", icon: "ClockIcon", value: "speed", score: 50 },
      { label: "Security / Data Risks", icon: "ShieldExclamationIcon", value: "security", score: 40 },
      { label: "Lack of Strategy", icon: "ChartBarIcon", value: "strategy", score: 50 },
    ]
  }
];

export default function AssessmentTool({ isOpen = false, onClose, startAtBooking = false }: { isOpen?: boolean; onClose?: () => void; startAtBooking?: boolean }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [totalScore, setTotalScore] = useState(0);
  const [isFinishing, setIsFinishing] = useState(startAtBooking);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showContactForm, setShowContactForm] = useState(startAtBooking);
  const [showBooking, setShowBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [contactInfo, setContactInfo] = useState({ email: '', company: '', phone: '' });

  const [isOpenLocal, setIsOpenLocal] = useState(isOpen);
  const [startAtBookingLocal, setStartAtBookingLocal] = useState(startAtBooking);

  // Global trigger listener
  React.useEffect(() => {
    const handleTrigger = (e: any) => {
      setStartAtBookingLocal(!!e.detail?.startAtBooking);
      setIsOpenLocal(true);
    };
    window.addEventListener('open-assessment', handleTrigger);
    return () => window.removeEventListener('open-assessment', handleTrigger);
  }, []);

  // Sync with prop if needed
  React.useEffect(() => {
    setIsOpenLocal(isOpen);
    setStartAtBookingLocal(startAtBooking);
  }, [isOpen, startAtBooking]);

  // Reset state when opened
  React.useEffect(() => {
    if (isOpenLocal) {
      setIsFinishing(startAtBookingLocal);
      setShowContactForm(startAtBookingLocal);
      setCurrentStep(0);
      setTotalScore(0);
      setIsBooked(false);
      setShowBooking(false);
    }
  }, [isOpenLocal, startAtBookingLocal]);

  // Handle local close
  const handleClose = () => {
    setIsOpenLocal(false);
    onClose?.();
  };

  // Listen for Google Calendar booking completion
  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin === 'https://calendar.google.com' || event.origin === 'https://calendar.app.google') {
        // ... listener logic ...
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleOptionSelect = (option: typeof STEPS[0]['options'][0]) => {
    const newAnswers = { ...answers, [STEPS[currentStep].id]: option.value };
    setAnswers(newAnswers);
    setTotalScore(prev => prev + option.score);

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinishing(true);
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...contactInfo, 
          score: (totalScore / STEPS.length).toFixed(0),
          answers 
        })
      });
      
      // Instead of redirecting away, show the booking iframe in the same modal
      setShowBooking(true);
    } catch (err) {
      alert("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpenLocal) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" onClick={handleClose} />
      
      <div className={`relative w-full ${showBooking ? 'max-w-7xl' : 'max-w-4xl'} bg-card border border-foreground/10 rounded-[2.5rem] shadow-2xl overflow-hidden transition-all duration-700 animate-in zoom-in-95 fade-in`}>
        
        {/* Header - Hide when booking to save space */}
        {!showBooking && (
          <div className="p-8 border-b border-foreground/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <Icon name="ClipboardDocumentCheckIcon" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-800 text-foreground uppercase tracking-tight">IT Health Scan v1.0</h3>
                <p className="text-xs text-foreground/40 uppercase tracking-[0.2em]">Diagnostic Phase: {isFinishing ? 'Completed' : `${currentStep + 1} of ${STEPS.length}`}</p>
              </div>
            </div>
            <button onClick={handleClose} className="p-3 hover:bg-foreground/5 rounded-full transition-colors text-foreground/40 hover:text-foreground">
              <Icon name="XMarkIcon" size={24} />
            </button>
          </div>
        )}

        <div className={`p-0 sm:p-0 ${showBooking ? 'h-[85vh] bg-white' : 'min-h-[500px]'} flex flex-col relative`}>
          {(showBooking || isBooked) && (
            <button 
              onClick={handleClose} 
              className="absolute top-6 right-6 z-[110] p-3 bg-black/50 hover:bg-black rounded-full transition-all text-white shadow-xl backdrop-blur-md"
            >
              <Icon name="XMarkIcon" size={24} />
            </button>
          )}

          {isBooked ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 bg-white text-black animate-in fade-in zoom-in duration-500">
              <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center text-white mb-8 shadow-2xl shadow-green-100">
                <Icon name="CheckIcon" size={48} />
              </div>
              <h4 className="text-4xl font-900 uppercase italic tracking-tighter mb-4 text-center">Booking Confirmed!</h4>
              <p className="text-lg text-black/50 text-center max-w-md mb-10 leading-relaxed">
                Thank you! Your consultation has been scheduled. You should receive a confirmation email shortly.
              </p>
              <p className="text-xs font-800 text-black/20 uppercase tracking-[0.3em]">Window closing automatically...</p>
            </div>
          ) : showBooking ? (
            <div className="flex-1 w-full h-full flex flex-col animate-in fade-in zoom-in duration-500">
              {/* Manual Confirmation Button (Top Bar) */}
              <div className="bg-foreground/5 p-4 flex justify-center border-b border-black/5">
                <button 
                  onClick={() => {
                    setIsBooked(true);
                    setTimeout(onClose, 3000);
                  }}
                  className="bg-green-600 text-white px-8 py-3 rounded-full text-xs font-900 uppercase tracking-widest hover:bg-green-700 transition-all shadow-lg"
                >
                  I've Completed the Booking
                </button>
              </div>

              <div className="flex-1">
                <iframe 
                  src="https://calendar.app.google/iWXXHMp8tq9YF2YE8" 
                  style={{ border: 0 }} 
                  width="100%" 
                  height="100%" 
                  frameBorder="0"
                  allow="camera; microphone; clipboard-write; calendar"
                />
              </div>
            </div>
          ) : !isFinishing ? (
            <div className="p-8 sm:p-12 space-y-10">
              <div className="space-y-4">
                <h4 className="text-3xl sm:text-4xl font-700 text-foreground leading-tight tracking-tight">
                  {STEPS[currentStep].question}
                </h4>
                <div className="w-full bg-foreground/5 h-1 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full transition-all duration-500 ease-out"
                    style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {STEPS[currentStep].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleOptionSelect(opt)}
                    className="group relative flex flex-col items-start p-6 rounded-3xl bg-foreground/[0.02] border border-foreground/5 hover:border-primary/50 hover:bg-primary/5 transition-all text-left overflow-hidden"
                  >
                    <div className="w-10 h-10 rounded-xl bg-foreground/5 group-hover:bg-primary/20 flex items-center justify-center text-foreground/40 group-hover:text-primary transition-colors mb-4">
                      <Icon name={opt.icon as any} size={20} />
                    </div>
                    <span className="text-lg font-700 text-foreground/80 group-hover:text-foreground transition-colors">
                      {opt.label}
                    </span>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Icon name="CheckCircleIcon" size={20} className="text-primary" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : !showContactForm ? (
            <div className="p-8 sm:p-12 flex flex-col items-center text-center space-y-10 py-10 animate-in fade-in duration-700">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center">
                  <span className="text-5xl font-900 text-primary italic">{(totalScore / STEPS.length).toFixed(0)}</span>
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin-slow" />
              </div>

              <div className="space-y-4 max-w-xl">
                <h4 className="text-4xl font-800 uppercase italic tracking-tighter">Diagnostic Report Ready.</h4>
                <p className="text-lg text-foreground/50 leading-relaxed">
                  Your infrastructure health score indicates significant optimization opportunities. We have generated a custom roadmap to secure and scale your operations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                <button 
                  className="flex-1 bg-primary text-primary-foreground py-5 rounded-2xl text-sm font-900 uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20"
                  onClick={() => setShowContactForm(true)}
                >
                  Book Assessment Review
                </button>
                <button 
                  className="flex-1 border border-foreground/10 text-foreground py-5 rounded-2xl text-sm font-700 uppercase tracking-widest hover:bg-foreground/5 transition-all"
                  onClick={onClose}
                >
                  Dismiss
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 sm:p-12 max-w-xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500 w-full">
              <div className="text-center space-y-3">
                <h4 className="text-2xl font-800 uppercase italic">Confirm Your Details</h4>
                <p className="text-sm text-foreground/50">Enter your info to receive the report and book your calendar slot.</p>
              </div>

              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <input 
                  required type="text" placeholder="Company Name" 
                  className="w-full bg-white border-none rounded-2xl py-5 px-6 text-base text-black outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-black/30 shadow-sm" 
                  value={contactInfo.company} onChange={(e) => setContactInfo({...contactInfo, company: e.target.value})}
                />
                <input 
                  required type="email" placeholder="Business Email" 
                  className="w-full bg-white border-none rounded-2xl py-5 px-6 text-base text-black outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-black/30 shadow-sm" 
                  value={contactInfo.email} onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                />
                <input 
                  required type="tel" placeholder="Phone Number" 
                  className="w-full bg-white border-none rounded-2xl py-5 px-6 text-base text-black outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-black/30 shadow-sm" 
                  value={contactInfo.phone} onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-5 rounded-2xl text-sm font-900 uppercase tracking-widest shadow-xl hover:opacity-90 disabled:opacity-50"
                >
                  {isSubmitting ? 'Processing...' : 'Send Report & Book Meeting'}
                </button>
                <button type="button" onClick={() => setShowContactForm(false)} className="w-full text-xs font-700 text-foreground/30 uppercase hover:text-foreground">Back to Score</button>
              </form>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-8 py-6 bg-foreground/[0.02] border-t border-foreground/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] text-foreground/30 uppercase tracking-widest font-800">
            <Icon name="LockClosedIcon" size={12} />
            Data Secured & Encrypted
          </div>
          <div className="text-[10px] text-foreground/30 uppercase tracking-widest font-800">
            © 2026 Inspireit Research Lab
          </div>
        </div>
      </div>
    </div>
  );
}
