// VoiceAISection.jsx — Premium Voice AI Receptionist UI
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GOLD = '#FDB514';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

/* ─── Animated Waveform ────────────────────────────────────── */
const Waveform = ({ active }) => (
  <div className="flex items-center justify-center gap-[3px] h-8">
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        className="w-[3px] rounded-full"
        style={{ background: `linear-gradient(180deg, ${GOLD}, #FDE08B)` }}
        animate={active ? {
          scaleY: [0.3, 1, 0.5, 1.2, 0.4, 1, 0.3],
          opacity: [0.5, 1, 0.7, 1, 0.6, 1, 0.5]
        } : { scaleY: 0.2, opacity: 0.3 }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          delay: i * 0.07,
          ease: 'easeInOut'
        }}
        style={{ height: '100%', background: `linear-gradient(180deg, ${GOLD}, #FDE08B)` }}
      />
    ))}
  </div>
);

/* ─── Glowing Mic Button ───────────────────────────────────── */
const MicButton = ({ isListening, isMuted, onClick }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.93 }}
    className="relative w-24 h-24 rounded-full flex items-center justify-center focus:outline-none"
    style={{
      background: isListening
        ? `radial-gradient(circle, #ff4444 0%, #cc0000 100%)`
        : `radial-gradient(circle, ${GOLD} 0%, #A67300 100%)`,
      boxShadow: isListening
        ? '0 0 0 0 rgba(255,68,68,0.4)'
        : `0 0 0 0 ${GOLD}66`
    }}
    animate={isListening ? {
      boxShadow: ['0 0 0 0 rgba(255,68,68,0.4)', '0 0 0 20px rgba(255,68,68,0)', '0 0 0 0 rgba(255,68,68,0.4)']
    } : {
      boxShadow: [`0 0 0 0 ${GOLD}66`, `0 0 0 16px ${GOLD}00`, `0 0 0 0 ${GOLD}66`]
    }}
    transition={{ duration: 1.5, repeat: Infinity }}
    id="mic-button"
  >
    {isMuted ? (
      <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 11h-1.7c0 .74-.16 1.43-.43 2.05l1.23 1.23c.56-.98.9-2.09.9-3.28zm-4.02.17c0-.06.02-.11.02-.17V5c0-1.66-1.34-3-3-3S9 3.34 9 5v.18l5.98 5.99zM4.27 3 3 4.27l6.01 6.01V11c0 1.66 1.33 3 2.99 3 .22 0 .44-.03.65-.08l1.66 1.66c-.71.33-1.5.52-2.31.52-2.76 0-5.3-2.1-5.3-5.1H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c.91-.13 1.77-.45 2.54-.9L19.73 21 21 19.73 4.27 3z"/>
      </svg>
    ) : (
      <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c-1.66 0-3 1.34-3 3v7c0 1.66 1.34 3 3 3s3-1.34 3-3V5c0-1.66-1.34-3-3-3zm5.3 10c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
      </svg>
    )}
  </motion.button>
);

/* ─── Service Suggestion Pills ─────────────────────────────── */
const SUGGESTIONS = [
  { label: '💻 Business Website', msg: 'Mujhe business website banwani hai' },
  { label: '🛒 E-Commerce Store', msg: 'Mujhe ecommerce website chahiye' },
  { label: '🤖 AI Chatbot', msg: 'Mujhe AI chatbot chahiye' },
  { label: '📱 WhatsApp Bot', msg: 'Mujhe WhatsApp bot chahiye' },
  { label: '🎨 Portfolio Website', msg: 'I need a portfolio website' },
  { label: '🚀 Landing Page', msg: 'Mujhe landing page chahiye' },
  { label: '🔧 Website Redesign', msg: 'Mujhe website redesign karwani hai' },
  { label: '🎙️ Voice AI', msg: 'I am interested in Voice AI Receptionist' },
];

/* ─── Lead Capture Card (12 fields) ───────────────────────── */
const LeadCard = ({ leadData, setLeadData, onSubmit, submitted }) => {
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl p-6 text-center"
        style={{ background: 'rgba(253,181,20,0.08)', border: `1px solid ${GOLD}44` }}
      >
        <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
          style={{ background: `linear-gradient(135deg, ${GOLD}, #FDE08B)` }}>
          <svg className="w-7 h-7 text-black" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
        </div>
        <h4 className="font-heading italic text-white text-xl mb-1">✅ Lead Saved!</h4>
        <p className="text-white/60 font-body text-sm">Our team will contact you at your preferred time. 🚀</p>
      </motion.div>
    );
  }

  const inputClass = "col-span-1 bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-[#FDB514]/50 transition-colors";
  const fullClass  = "col-span-2 bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm font-body placeholder:text-white/25 focus:outline-none focus:border-[#FDB514]/50 transition-colors";

  return (
    <div className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <h4 className="font-body text-white/80 text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: GOLD }} />
        Book Free Consultation
      </h4>
      <div className="grid grid-cols-2 gap-2.5">
        {/* Row 1: Name + Phone */}
        <input className={inputClass} type="text" placeholder="Your Name *" value={leadData.name || ''}
          onChange={e => setLeadData(p => ({ ...p, name: e.target.value }))} />
        <input className={inputClass} type="tel" placeholder="WhatsApp Number *" value={leadData.phone || ''}
          onChange={e => setLeadData(p => ({ ...p, phone: e.target.value }))} />
        {/* Row 2: Email full width */}
        <input className={fullClass} type="email" placeholder="Email Address (optional)" value={leadData.email || ''}
          onChange={e => setLeadData(p => ({ ...p, email: e.target.value }))} />
        {/* Row 3: Business Name + Business Type */}
        <input className={inputClass} type="text" placeholder="Business Name" value={leadData.businessName || ''}
          onChange={e => setLeadData(p => ({ ...p, businessName: e.target.value }))} />
        <input className={inputClass} type="text" placeholder="Business Type (e.g. salon)" value={leadData.businessType || ''}
          onChange={e => setLeadData(p => ({ ...p, businessType: e.target.value }))} />
        {/* Row 4: Service select full width */}
        <select className={fullClass + ' appearance-none'}
          value={leadData.serviceInterest || ''}
          onChange={e => setLeadData(p => ({ ...p, serviceInterest: e.target.value }))}
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23ffffff' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")", backgroundPosition: 'right 0.5rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat', paddingRight: '2rem' }}
        >
          <option value="" className="bg-[#0A0A0F]">Select Service *</option>
          {['Business Website','E-commerce Website','Portfolio Website','Landing Page','AI Chatbot','WhatsApp Bot','Voice AI Receptionist','Website Redesign','Website Maintenance'].map(s => (
            <option key={s} value={s} className="bg-[#0A0A0F]">{s}</option>
          ))}
        </select>
        {/* Row 5: Budget + Timeline */}
        <input className={inputClass} type="text" placeholder="Budget (e.g. ₹30,000)" value={leadData.budget || ''}
          onChange={e => setLeadData(p => ({ ...p, budget: e.target.value }))} />
        <input className={inputClass} type="text" placeholder="Timeline (e.g. 1 month)" value={leadData.timeline || ''}
          onChange={e => setLeadData(p => ({ ...p, timeline: e.target.value }))} />
        {/* Row 6: Location + Preferred Contact Time */}
        <input className={inputClass} type="text" placeholder="City / Location" value={leadData.location || ''}
          onChange={e => setLeadData(p => ({ ...p, location: e.target.value }))} />
        <input className={inputClass} type="text" placeholder="Best time to call" value={leadData.preferredContactTime || ''}
          onChange={e => setLeadData(p => ({ ...p, preferredContactTime: e.target.value }))} />
        {/* Row 7: Existing Website full width */}
        <input className={fullClass} type="url" placeholder="Existing website URL (or leave blank)" value={leadData.existingWebsite || ''}
          onChange={e => setLeadData(p => ({ ...p, existingWebsite: e.target.value }))} />
        {/* Row 8: Requirement Summary */}
        <textarea className={fullClass + ' resize-none'} rows={2}
          placeholder="Brief project requirement..."
          value={leadData.requirementSummary || ''}
          onChange={e => setLeadData(p => ({ ...p, requirementSummary: e.target.value }))}
        />
      </div>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onSubmit}
        className="mt-4 w-full py-3 rounded-xl font-body font-bold text-sm text-black uppercase tracking-wider transition-all"
        style={{ background: `linear-gradient(90deg, ${GOLD}, #FDE08B)`, boxShadow: `0 0 20px ${GOLD}44` }}
      >
        Save Lead & Book Free Consultation 🚀
      </motion.button>
    </div>
  );
};

/* ─── Main VoiceAI Section ─────────────────────────────────── */
const VoiceAISection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiReply, setAiReply] = useState("Hello! Welcome to WebsiteClub. I'm Aria, your AI receptionist. 😊 What can I help you with today — are you looking to build a website, set up an AI chatbot, or something else?");
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! Welcome to WebsiteClub. I'm Aria, your AI receptionist. 😊 What can I help you with today — are you looking to build a website, set up an AI chatbot, or something else?" }
  ]);
  const [textInput, setTextInput] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);
  const [backendOnline, setBackendOnline] = useState(null);
  const [leadData, setLeadData] = useState({});
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('voice'); // 'voice' | 'history' | 'lead'
  const [selectedLang, setSelectedLang] = useState('en-US'); // 'en-US' | 'hi-IN' | 'hinglish'

  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);
  const chatEndRef = useRef(null);

  // Check browser SpeechRecognition support
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSpeechSupported(false);
      setActiveTab('chat');
    }
  }, []);

  // Check backend health
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/health`, { signal: AbortSignal.timeout(3000) });
        setBackendOnline(res.ok);
      } catch {
        setBackendOnline(false);
      }
    };
    checkHealth();
  }, []);

  // Adjust initial message language when selected language changes
  useEffect(() => {
    if (messages.length === 1 && messages[0].role === 'assistant') {
      let initialGreeting = '';
      if (selectedLang === 'hi-IN') {
        initialGreeting = "नमस्ते! WebsiteClub में आपका स्वागत है। मैं Aria हूँ, आपकी AI रिसेप्शनिस्ट। 😊 आज मैं आपकी कैसे मदद कर सकती हूँ?";
      } else if (selectedLang === 'hinglish') {
        initialGreeting = "Hello! WebsiteClub mein aapka swagat hai. Main Aria hoon, aapki AI receptionist. 😊 Aaj main aapki kaise help kar sakti hoon?";
      } else {
        initialGreeting = "Hello! Welcome to WebsiteClub. I'm Aria, your AI receptionist. 😊 What can I help you with today — are you looking to build a website, set up an AI chatbot, or something else?";
      }
      setMessages([{ role: 'assistant', content: initialGreeting }]);
      setAiReply(initialGreeting);
      
      if (isOpen) {
        speak(initialGreeting);
      }
    }
  }, [selectedLang, isOpen]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ─── Text-to-Speech ─────────────────────────────────────── */
  const speak = useCallback((text) => {
    if (isMuted || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    utter.volume = 1;
    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);

    // Pick SpeechSynthesis voice based on text language
    const isHindiReply = /[\u0900-\u097F]/.test(text);
    const voices = window.speechSynthesis.getVoices();
    let preferred = null;

    if (isHindiReply) {
      preferred = voices.find(v => v.lang.replace('_', '-').toLowerCase() === 'hi-in')
        || voices.find(v => v.lang.toLowerCase().startsWith('hi'));
    } else {
      // English or Hinglish (Latin)
      preferred = voices.find(v => v.lang.replace('_', '-').toLowerCase() === 'en-us')
        || voices.find(v => v.lang.replace('_', '-').toLowerCase() === 'en-in')
        || voices.find(v => v.lang.toLowerCase().startsWith('en'));
    }

    if (preferred) {
      utter.voice = preferred;
      utter.lang = preferred.lang;
    }

    synthRef.current.speak(utter);
  }, [isMuted]);

  const getOfflineFallback = (text, currentMessages) => {
    const t = text.toLowerCase();

    // Language detection
    let lang = 'en';
    if (/[\u0900-\u097F]/.test(text)) {
      lang = 'hi';
    } else {
      const hinglishWords = ['kya','chahiye','kitna','mujhe','aap','hai','hoon','sakte','sakti','naam','kab','banwani','banwana','banana','zaroor','bilkul','accha','theek','nahi','website'];
      const words = t.split(/[\s,?.!]+/);
      if (words.filter(w => hinglishWords.includes(w)).length >= 1) lang = 'hinglish';
    }

    const step = (currentMessages || []).filter(m => m.role === 'user').length;

    // Step 1 — first user message: service-specific opener
    if (step <= 1) {
      if (lang === 'hinglish') {
        if (t.match(/salon|beauty|parlour/)) return 'Bilkul! Aapke salon ke liye hum ek beautiful aur modern website bana sakte hain jo naye clients attract kare. 💅 Aapke salon ka naam kya hai?';
        if (t.match(/ecommerce|e-commerce|online shop|products|sell/)) return 'Great! Ek branded e-commerce store aapki sales badhaa sakta hai. 🛍️ Aapka brand ya store ka naam kya hai?';
        if (t.match(/chatbot|ai bot|bot/)) return 'Zaroor! AI chatbot 24/7 leads capture karta hai aur customer queries handle karta hai. Kya aap chatbot lead collection, customer support, ya booking ke liye chahte hain?';
        if (t.match(/whatsapp/)) return 'WhatsApp Bot ek powerful tool hai — automated replies, lead capture, booking sab ek jagah. Aap kiske liye yeh chahte hain — salon, restaurant, ya koi aur business?';
        if (t.match(/portfolio/)) return 'Ek professional portfolio website aapki skills ko perfectly showcase karta hai. Aap kis field mein hain — photographer, designer, developer?';
        if (t.match(/landing page|funnel/)) return 'Bilkul! Ek high-converting landing page aapke leads 3x tak badhaa sakta hai. Yeh landing page kis product ya service ke liye hogi?';
        if (t.match(/restaurant|hotel|food|cafe/)) return 'Bahut accha! 🍽️ Restaurants ke liye hum online menu, table booking aur ordering system ke saath website banate hain. Aapke restaurant ka naam kya hai?';
        if (t.match(/voice|receptionist/)) return 'Voice AI Receptionist aapke business ke liye 24/7 calls handle karta hai! 🎙️ Aap kis business ke liye yeh chahte hain?';
        if (t.match(/redesign/)) return 'Bilkul! Ek fresh modern redesign aapki website ka pura look aur performance improve kar sakta hai. Aapki current website mein kya problem hai?';
        return 'Bahut accha! Hum aapki poori madad karenge. Sabse pehle — aapka business kis type ka hai?';
      } else if (lang === 'hi') {
        if (t.match(/salon|beauty/)) return 'बिल्कुल! आपके सैलून के लिए एक खूबसूरत website बना सकते हैं। 💅 आपके सैलून का नाम क्या है?';
        if (t.match(/ecommerce|e-commerce/)) return 'बेहतरीन! E-commerce store आपकी sales बढ़ा सकता है। 🛍️ आपके brand का नाम क्या है?';
        if (t.match(/chatbot|bot/)) return 'ज़रूर! AI chatbot 24/7 काम करता है। आप chatbot किस काम के लिए चाहते हैं — lead collection, customer support, या booking?';
        return 'बहुत बढ़िया! आपका बिज़नेस किस प्रकार का है?';
      } else {
        if (t.match(/salon|beauty/)) return "Absolutely! We'll create a stunning website for your salon. 💅 What is your salon's name?";
        if (t.match(/ecommerce|e-commerce|online shop/)) return "Excellent! A great e-commerce store can dramatically boost your sales. 🛍️ What is your brand name?";
        if (t.match(/chatbot|bot/)) return 'Great! An AI chatbot works 24/7 to capture leads and handle customer queries. What do you primarily need it for — lead collection, customer support, or booking?';
        if (t.match(/whatsapp/)) return 'A WhatsApp bot is incredibly powerful for automating customer communication. What type of business is this for?';
        if (t.match(/portfolio/)) return 'A professional portfolio is a great investment! What field are you in — photography, design, or development?';
        if (t.match(/landing page/)) return 'Smart choice! A high-converting landing page can 3x your leads. What product or service is this landing page for?';
        if (t.match(/restaurant|hotel|food|cafe/)) return "Wonderful! 🍽️ For restaurants we include online menus, table booking, and food ordering features. What is your restaurant's name?";
        if (t.match(/voice|receptionist/)) return 'A Voice AI Receptionist handles calls 24/7 — never miss a customer again! 🎙️ What type of business is this for?';
        return 'That sounds great! Could you tell me what type of business you run?';
      }
    }

    // Steps 2+ — sequential follow-up questions based on conversation step
    const flowHinglish = [
      'Aapke business ka naam kya hai?',
      'Kya aapke paas already ek website hai, ya yeh bilkul naya project hai?',
      'Aapko roughly kitne pages chahiye — jaise Home, About, Services, Contact?',
      'Kya aapko koi special features chahiye jaise booking system, payment gateway, ya WhatsApp integration?',
      'Aap Standard package, Premium package, ya AI-powered website prefer karte hain?',
      'Aapka budget range kya hai is project ke liye?',
      'Aap kab tak website launch karna chahte hain?',
      'Kya aap apna WhatsApp number share kar sakte hain? Hum FREE consultation ke liye call karenge. 📞',
      'Aur aakhri mein — aapka email address kya hai?',
    ];
    const flowHindi = [
      'आपके बिज़नेस का नाम क्या है?',
      'क्या आपके पास पहले से कोई वेबसाइट है, या यह नया प्रोजेक्ट है?',
      'आपको लगभग कितने पेज चाहिए?',
      'क्या आपको कोई विशेष फीचर चाहिए जैसे बुकिंग सिस्टम या पेमेंट गेटवे?',
      'आप Standard, Premium, या AI-Powered Package में से क्या पसंद करेंगे?',
      'इस प्रोजेक्ट के लिए आपका बजट क्या है?',
      'आप कब तक वेबसाइट लॉन्च करना चाहते हैं?',
      'क्या आप अपना WhatsApp नंबर शेयर कर सकते हैं? 📞',
      'आपका email address क्या है?',
    ];
    const flowEn = [
      'What is your business name?',
      'Do you already have a website, or is this a fresh new project?',
      'Roughly how many pages would you need — like Home, About, Services, Contact?',
      'Do you need any special features like a booking system, payment gateway, or admin dashboard?',
      'Do you prefer a Standard package, a Premium package, or an AI-powered website?',
      'What budget range are you working with for this project?',
      'When would you like to have your website ready?',
      'Can I get your WhatsApp number so our team can call you for a FREE consultation? 📞',
      'And what is your email address so we can send you our portfolio and proposal?',
    ];

    const flow = lang === 'hi' ? flowHindi : lang === 'hinglish' ? flowHinglish : flowEn;
    const idx = Math.min(step - 1, flow.length - 1);
    return flow[idx];
  };

  const autoExtractLeadInfo = (userText, currentMessages) => {
    // Phone — Indian 10-digit or international
    const phoneMatch = userText.match(/(?:\+91[\s-]?)?[6-9]\d{9}|\+\d{1,3}[\s-]?\d{7,12}/);
    if (phoneMatch) setLeadData(prev => ({ ...prev, phone: phoneMatch[0].replace(/[\s-]/g, '') }));

    // Email
    const emailMatch = userText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    if (emailMatch) setLeadData(prev => ({ ...prev, email: emailMatch[0].toLowerCase() }));
    if (/\bskip\b|no email|email nahi/i.test(userText)) setLeadData(prev => ({ ...prev, email: prev.email || 'skipped' }));

    // URL — existing website
    const urlMatch = userText.match(/https?:\/\/[^\s]+|www\.[^\s]+/i);
    if (urlMatch) setLeadData(prev => ({ ...prev, existingWebsite: urlMatch[0] }));
    if (/^\s*no\s*$|nahi|don't have|naheen/i.test(userText) && !urlMatch)
      setLeadData(prev => ({ ...prev, existingWebsite: prev.existingWebsite || 'None' }));

    // Budget
    const budgetMatch = userText.match(/(?:rs\.?|inr|₹)\s*\d[\d,]*|[\d,]+\s*(?:k\b|thousand|lakhs?)/i);
    if (budgetMatch) setLeadData(prev => ({ ...prev, budget: budgetMatch[0].trim() }));
    if (/asap|urgent|abhi|immediately/i.test(userText)) setLeadData(prev => ({ ...prev, timeline: prev.timeline || 'ASAP' }));

    // Extract business name from previous AI question → current user answer context
    if (currentMessages && currentMessages.length >= 2) {
      const prevAI = currentMessages[currentMessages.length - 2];
      if (prevAI && prevAI.role === 'assistant') {
        const q = prevAI.content.toLowerCase();
        if ((q.includes('business name') || q.includes('salon ka naam') || q.includes('brand name') ||
             q.includes('naam kya hai') || q.includes("restaurant's name") || q.includes('salon name')) &&
            userText.trim().length < 80 && !userText.match(/[?@]/) ) {
          setLeadData(prev => ({ ...prev, businessName: userText.trim() }));
        }
        if ((q.includes('type of business') || q.includes('business kis type') || q.includes('kis field') ||
             q.includes('business kya hai') || q.includes('which industry') || q.includes('type ka business') ||
             q.includes('किस प्रकार का')) && userText.trim().length < 100) {
          setLeadData(prev => ({ ...prev, businessType: userText.trim() }));
        }
        // Name
        if ((q.includes('naam kya hai') || q.includes('your name') || q.includes('may i know your name') ||
             q.includes('aapka naam') || q.includes('आपका नाम')) && userText.trim().length < 50) {
          setLeadData(prev => ({ ...prev, name: prev.name || userText.trim() }));
        }
        // Location
        if ((q.includes('city') || q.includes('location') || q.includes('area') || q.includes('kaun se city') ||
             q.includes('किस city')) && userText.trim().length < 80) {
          setLeadData(prev => ({ ...prev, location: prev.location || userText.trim() }));
        }
        // Preferred contact time
        if ((q.includes('best time') || q.includes('call karne') || q.includes('call you') ||
             q.includes('contact time') || q.includes('call का best')) && userText.trim().length < 80) {
          setLeadData(prev => ({ ...prev, preferredContactTime: prev.preferredContactTime || userText.trim() }));
        }
        // Requirement summary
        if ((q.includes('main goal') || q.includes('requirement') || q.includes('few words') ||
             q.includes('thoda batayein') || q.includes('goal kya hai')) && userText.trim().length < 300) {
          setLeadData(prev => ({ ...prev, requirementSummary: prev.requirementSummary || userText.trim() }));
        }
        // Service interest from suggestion pills / keywords
        const lower = userText.toLowerCase();
        if (lower.match(/ecommerce|e-commerce|online shop/)) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'E-commerce Website' }));
        else if (lower.includes('chatbot')) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'AI Chatbot' }));
        else if (lower.includes('whatsapp bot')) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'WhatsApp Bot' }));
        else if (lower.includes('portfolio')) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'Portfolio Website' }));
        else if (lower.includes('landing page')) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'Landing Page' }));
        else if (lower.match(/voice|receptionist/)) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'Voice AI Receptionist' }));
        else if (lower.includes('redesign')) setLeadData(prev => ({ ...prev, serviceInterest: prev.serviceInterest || 'Website Redesign' }));
        else if (lower.match(/website|site|web/)) setLeadData(prev => (prev.serviceInterest ? prev : { ...prev, serviceInterest: 'Business Website' }));
      }
    }
  };

  /* ─── Send Message to AI ─────────────────────────────────── */
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isLoading) return;

    const userMsg = { role: 'user', content: text.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setTranscript('');
    setTextInput('');
    setIsLoading(true);

    try {
      let replyText = '';

      if (backendOnline) {
        const res = await fetch(`${BACKEND_URL}/api/ai/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: newMessages, sessionId: Date.now().toString() }),
          signal: AbortSignal.timeout(15000)
        });
        const data = await res.json();
        replyText = data.reply || 'Sorry, I had trouble understanding. Could you rephrase that?';
        // Sync all 12 extracted lead fields from server
        if (data.extractedLead && Object.keys(data.extractedLead).length > 0) {
          setLeadData(prev => ({ ...prev, ...data.extractedLead }));
        }
      } else {
        // Offline fallback — conversation-aware
        await new Promise(r => setTimeout(r, 600));
        replyText = getOfflineFallback(text, newMessages);
      }

      const assistantMsg = { role: 'assistant', content: replyText };
      setMessages(prev => [...prev, assistantMsg]);
      setAiReply(replyText);
      speak(replyText);

      // Auto-extract all 12 lead fields from user message + conversation context
      autoExtractLeadInfo(text, newMessages);

      // Always persist to localStorage (works offline too)
      try {
        const langMap = { 'en-US': 'English', 'hi-IN': 'Hindi', 'hinglish': 'Hinglish' };
        const snapshot = {
          ...leadData,
          language: langMap[selectedLang] || 'English',
          conversationSummary: newMessages.slice(-8).map(m => `[${m.role}]: ${m.content}`).join('\n'),
          messages: newMessages,
          source: 'voice-ai',
          updatedAt: new Date().toISOString(),
        };
        localStorage.setItem('wc_lead_draft', JSON.stringify(snapshot));
      } catch { /* ignore storage errors */ }

    } catch {
      const errorMsg = 'I apologize for the interruption! Please try again, or contact us at hello@websiteclub.com 🙏';
      setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);
      setAiReply(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, backendOnline, speak]);

  /* ─── Speech Recognition ─────────────────────────────────── */
  const startListening = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    
    if (selectedLang === 'en-US') {
      recognition.lang = 'en-US';
    } else {
      // Hindi or Hinglish voice recognition
      recognition.lang = 'hi-IN';
    }

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const t = Array.from(event.results).map(r => r[0].transcript).join('');
      setTranscript(t);
      if (event.results[0].isFinal && t.trim()) {
        sendMessage(t.trim());
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [selectedLang, sendMessage]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  /* ─── Submit Lead ─────────────────────────────────────────── */
  const submitLead = async () => {
    if (!leadData.phone) {
      alert('WhatsApp number is required for our team to contact you.');
      return;
    }
    // Validate phone
    const phoneClean = (leadData.phone || '').replace(/[\s-]/g, '');
    const validPhone = /^(?:\+91)?[6-9]\d{9}$/.test(phoneClean) || /^\+\d{8,14}$/.test(phoneClean);
    if (!validPhone) {
      alert('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    // Validate email if provided
    if (leadData.email && leadData.email !== 'skipped') {
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadData.email);
      if (!validEmail) {
        alert('Please enter a valid email address (or leave it blank).');
        return;
      }
    }

    const langMap = { 'en-US': 'English', 'hi-IN': 'Hindi', 'hinglish': 'Hinglish' };
    const convSummary = messages.slice(-12).map(m => `[${m.role.toUpperCase()}]: ${m.content}`).join('\n');
    const payload = {
      ...leadData,
      language: langMap[selectedLang] || 'English',
      conversationSummary: convSummary,
      messages,
      source: 'voice-ai',
    };

    try {
      if (backendOnline) {
        await fetch(`${BACKEND_URL}/api/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      // Always save to localStorage as permanent record
      const saved = JSON.parse(localStorage.getItem('wc_leads') || '[]');
      saved.unshift({ ...payload, savedAt: new Date().toISOString() });
      localStorage.setItem('wc_leads', JSON.stringify(saved.slice(0, 50)));
      localStorage.removeItem('wc_lead_draft');
      setLeadSubmitted(true);
    } catch {
      // Save locally even if API fails
      try {
        const saved = JSON.parse(localStorage.getItem('wc_leads') || '[]');
        saved.unshift({ ...payload, savedAt: new Date().toISOString(), offlineSave: true });
        localStorage.setItem('wc_leads', JSON.stringify(saved.slice(0, 50)));
      } catch { /* ignore */ }
      setLeadSubmitted(true);
    }
  };

  /* ─── Mic toggle ─────────────────────────────────────────── */
  const handleMicToggle = () => {
    if (isListening) stopListening();
    else startListening();
  };

  /* ─── Render ─────────────────────────────────────────────── */
  return (
    <section id="voice-ai" className="relative w-full py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0A0F 0%, #050510 50%, #0A0A0F 100%)' }}>

      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${GOLD}08 0%, transparent 70%)`, filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(100,0,255,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="relative z-10 max-w-[1300px] mx-auto px-6">

        {/* ── Section Header ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-body font-bold tracking-[0.4em] uppercase mb-4" style={{ color: GOLD }}>
            // Voice AI Receptionist
          </p>
          <h2 className="font-heading italic text-white text-5xl md:text-7xl lg:text-8xl tracking-tight mb-5">
            Meet Your <span style={{ color: GOLD }}>AI Receptionist</span>
          </h2>
          <p className="text-white/60 font-body text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Available 24/7 in 7 languages. Talk to our AI, get instant answers about services, pricing, and book your free consultation.
          </p>

          {/* Backend status indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="w-2 h-2 rounded-full"
              style={{ background: backendOnline === null ? '#888' : backendOnline ? '#22c55e' : GOLD,
                boxShadow: backendOnline ? '0 0 6px #22c55e' : 'none' }} />
            <span className="text-white/40 font-body text-xs uppercase tracking-wider">
              {backendOnline === null ? 'Connecting...' : backendOnline ? 'AI Online' : 'Demo Mode (Local AI)'}
            </span>
          </div>
        </motion.div>

        {/* ── Main Widget ──────────────────────────────────────── */}
        <AnimatePresence>
          {!isOpen ? (
            /* ── Launch Button ─────────────────────────────────── */
            <motion.div
              key="launch"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-8"
            >
              {/* Big mic CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(true)}
                className="relative w-40 h-40 rounded-full flex items-center justify-center focus:outline-none"
                id="open-voice-ai-btn"
                style={{
                  background: `radial-gradient(circle, ${GOLD}22 0%, transparent 70%)`,
                  border: `2px solid ${GOLD}44`,
                }}
              >
                {/* Pulse rings */}
                {[1, 2, 3].map(n => (
                  <motion.div key={n} className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${GOLD}${30 - n * 8}` }}
                    animate={{ scale: [1, 1.3 + n * 0.2], opacity: [0.4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: n * 0.4 }}
                  />
                ))}
                {/* Inner gold circle */}
                <div className="w-24 h-24 rounded-full flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, #A67300)`, boxShadow: `0 0 40px ${GOLD}66` }}>
                  <svg className="w-12 h-12 text-black" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2c-1.66 0-3 1.34-3 3v7c0 1.66 1.34 3 3 3s3-1.34 3-3V5c0-1.66-1.34-3-3-3zm5.3 10c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
                  </svg>
                </div>
              </motion.button>

              <div className="text-center">
                <p className="text-white font-body text-lg font-medium">Talk to AI Receptionist</p>
                <p className="text-white/40 font-body text-sm mt-1">Click to start • Supports voice & text</p>
              </div>

              {/* Feature pills */}
              <div className="flex flex-wrap justify-center gap-3 max-w-lg">
                {['🌐 7 Languages', '⚡ Instant Response', '📋 Lead Capture', '🔒 100% Secure', '🎯 Sales Focused', '📞 Free Consultation'].map(f => (
                  <span key={f} className="px-4 py-2 rounded-full font-body text-sm text-white/70"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            /* ── Open AI Widget ────────────────────────────────── */
            <motion.div
              key="widget"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* ── Left: Voice Interface ─────────────────────── */}
              <div className="lg:col-span-2 flex flex-col gap-4">

                {/* Call Card */}
                <div className="rounded-3xl p-8 relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(20,15,5,0.95) 0%, rgba(10,10,20,0.95) 100%)',
                    border: `1px solid ${GOLD}33`,
                    boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${GOLD}11`
                  }}>

                  {/* Gradient top border line */}
                  <div className="absolute top-0 left-0 right-0 h-[1px]"
                    style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />

                  {/* Top row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ background: `linear-gradient(135deg, ${GOLD}33, ${GOLD}11)`, border: `1px solid ${GOLD}55` }}>
                        <span className="font-heading italic text-lg" style={{ color: GOLD }}>W</span>
                      </div>
                      <div>
                        <p className="text-white font-body font-semibold text-sm">WebsiteClub AI</p>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400"
                            style={{ boxShadow: '0 0 6px #22c55e' }} />
                          <p className="text-white/40 font-body text-[11px]">Online • Ready to help</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={selectedLang}
                        onChange={(e) => setSelectedLang(e.target.value)}
                        className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-white text-xs font-body focus:outline-none focus:border-[#FDB514]/50 transition-all cursor-pointer hover:border-white/20 appearance-none pr-8"
                        style={{
                          backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`,
                          backgroundPosition: 'right 0.5rem center',
                          backgroundSize: '1.25rem',
                          backgroundRepeat: 'no-repeat'
                        }}
                      >
                        <option value="en-US" className="bg-[#0A0A0F] text-white">🇬🇧 English</option>
                        <option value="hi-IN" className="bg-[#0A0A0F] text-white">🇮🇳 Hindi</option>
                        <option value="hinglish" className="bg-[#0A0A0F] text-white">🇮🇳 Hinglish</option>
                      </select>

                      <button onClick={() => setIsOpen(false)}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/05 transition-all">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Waveform area */}
                  <div className="flex flex-col items-center gap-6 mb-8">
                    <Waveform active={isListening || isSpeaking} />

                    {/* Status text */}
                    <p className="text-white/50 font-body text-sm min-h-[20px]">
                      {isLoading ? '🤔 AI is thinking...' :
                       isListening ? '🎙 Listening... speak now' :
                       isSpeaking ? '🔊 AI is speaking...' :
                       '💬 Press mic to speak or type below'}
                    </p>

                    {/* Mic button */}
                    {speechSupported && (
                      <MicButton isListening={isListening} isMuted={isMuted} onClick={handleMicToggle} />
                    )}

                    {/* Control buttons */}
                    <div className="flex items-center gap-4">
                      {speechSupported && (
                        <>
                          <button
                            onClick={stopListening}
                            disabled={!isListening}
                            className="w-12 h-12 rounded-full flex items-center justify-center transition-all font-body text-xs"
                            style={{
                              background: isListening ? 'rgba(255,68,68,0.15)' : 'rgba(255,255,255,0.05)',
                              border: isListening ? '1px solid rgba(255,68,68,0.4)' : '1px solid rgba(255,255,255,0.1)',
                              color: isListening ? '#ff6666' : 'rgba(255,255,255,0.3)'
                            }}
                            title="Stop listening"
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M6 6h12v12H6z"/>
                            </svg>
                          </button>
                          <button
                            onClick={() => { setIsMuted(m => !m); window.speechSynthesis?.cancel(); }}
                            className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                            style={{
                              background: isMuted ? `${GOLD}22` : 'rgba(255,255,255,0.05)',
                              border: isMuted ? `1px solid ${GOLD}44` : '1px solid rgba(255,255,255,0.1)',
                              color: isMuted ? GOLD : 'rgba(255,255,255,0.4)'
                            }}
                            title={isMuted ? 'Unmute' : 'Mute'}
                          >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                              {isMuted
                                ? <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                                : <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                              }
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Transcript box */}
                  {(transcript || isListening) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl p-4 mb-4"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      <p className="text-[10px] uppercase tracking-widest text-white/30 font-body mb-2">You said:</p>
                      <p className="text-white font-body text-sm leading-relaxed">
                        {transcript || <span className="text-white/30 italic">Listening...</span>}
                      </p>
                    </motion.div>
                  )}

                  {/* AI Reply box */}
                  <div className="rounded-xl p-4" style={{ background: `${GOLD}08`, border: `1px solid ${GOLD}22` }}>
                    <p className="text-[10px] uppercase tracking-widest mb-2 font-body" style={{ color: `${GOLD}80` }}>AI Receptionist:</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={aiReply}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-white font-body text-sm leading-relaxed"
                      >
                        {isLoading
                          ? <span className="flex items-center gap-2">
                              <span className="text-white/40">Thinking</span>
                              {[0,1,2].map(i => (
                                <motion.span key={i} className="w-1.5 h-1.5 rounded-full inline-block"
                                  style={{ background: GOLD }}
                                  animate={{ opacity: [0.3, 1, 0.3] }}
                                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                                />
                              ))}
                            </span>
                          : aiReply}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Text Input (always visible as fallback) */}
                <div className="rounded-2xl p-4 flex gap-3"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <input
                    type="text"
                    value={textInput}
                    onChange={e => setTextInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage(textInput)}
                    placeholder={speechSupported ? "Or type your message..." : "Type your message here (Voice not supported in this browser)"}
                    className="flex-1 bg-transparent text-white font-body text-sm placeholder:text-white/25 focus:outline-none"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => sendMessage(textInput)}
                    disabled={!textInput.trim() || isLoading}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all flex-shrink-0"
                    style={{
                      background: textInput.trim() ? `linear-gradient(135deg, ${GOLD}, #A67300)` : 'rgba(255,255,255,0.05)',
                      color: textInput.trim() ? '#000' : 'rgba(255,255,255,0.3)'
                    }}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                  </motion.button>
                </div>

                {/* Suggestion Pills */}
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map(s => (
                    <motion.button
                      key={s.label}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => sendMessage(s.msg)}
                      className="px-4 py-2 rounded-full font-body text-xs text-white/70 hover:text-white transition-all"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      {s.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* ── Right: Tabs Panel ─────────────────────────── */}
              <div className="flex flex-col gap-4">
                {/* Tabs */}
                <div className="flex rounded-2xl p-1 gap-1"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  {[
                    { id: 'history', label: 'History' },
                    { id: 'lead', label: 'Book Call' },
                  ].map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className="flex-1 py-2 rounded-xl font-body text-xs font-semibold uppercase tracking-wider transition-all"
                      style={{
                        background: activeTab === tab.id ? `linear-gradient(135deg, ${GOLD}22, ${GOLD}11)` : 'transparent',
                        color: activeTab === tab.id ? GOLD : 'rgba(255,255,255,0.4)',
                        border: activeTab === tab.id ? `1px solid ${GOLD}33` : '1px solid transparent'
                      }}>
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Conversation History */}
                {activeTab === 'history' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-2xl p-4 flex-1 overflow-y-auto"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', maxHeight: '420px' }}
                  >
                    <div className="flex flex-col gap-3">
                      {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className="max-w-[85%] rounded-2xl px-4 py-3 font-body text-sm leading-relaxed"
                            style={msg.role === 'user'
                              ? { background: `${GOLD}22`, border: `1px solid ${GOLD}33`, color: '#fff' }
                              : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.85)' }
                            }>
                            {msg.content}
                          </div>
                        </div>
                      ))}
                      {isLoading && (
                        <div className="flex justify-start">
                          <div className="rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
                            <div className="flex gap-1">
                              {[0,1,2].map(i => (
                                <motion.div key={i} className="w-2 h-2 rounded-full"
                                  style={{ background: GOLD }}
                                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>
                  </motion.div>
                )}

                {/* Lead Capture */}
                {activeTab === 'lead' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <LeadCard
                      leadData={leadData}
                      setLeadData={setLeadData}
                      onSubmit={submitLead}
                      submitted={leadSubmitted}
                    />
                  </motion.div>
                )}

                {/* CTA Card */}
                <div className="rounded-2xl p-5 text-center"
                  style={{ background: `linear-gradient(135deg, ${GOLD}11, ${GOLD}05)`, border: `1px solid ${GOLD}22` }}>
                  <p className="text-white/60 font-body text-xs mb-3 leading-relaxed">
                    Prefer a direct call? Our team is available Mon–Sat, 9am–6pm IST.
                  </p>
                  <a href="https://wa.me/919876543210?text=Hi%20WebsiteClub%2C%20I%20want%20a%20free%20consultation"
                    target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl font-body font-bold text-sm text-black w-full transition-all hover:opacity-90"
                    style={{ background: `linear-gradient(90deg, ${GOLD}, #FDE08B)` }}>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.43-1.31c1.37.73 2.92 1.14 4.56 1.14 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z"/>
                    </svg>
                    WhatsApp Us Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Sticky WhatsApp Button ─────────────────────────────── */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi%20WebsiteClub%2C%20I%20want%20a%20free%20consultation"
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 1, type: 'spring', stiffness: 300 }}
        className="fixed bottom-8 right-6 z-[999] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', boxShadow: '0 8px 30px rgba(37,211,102,0.4)' }}
        id="whatsapp-btn"
        title="Chat on WhatsApp"
      >
        <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.38 1.26 4.8L2.05 22l5.43-1.31c1.37.73 2.92 1.14 4.56 1.14 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.87 13.96c-.24.67-1.4 1.3-1.92 1.38-.49.08-1.1.11-1.78-.11a15.7 15.7 0 0 1-1.61-.59c-2.81-1.21-4.65-4.06-4.8-4.25-.14-.2-1.14-1.52-1.14-2.89 0-1.37.72-2.05.97-2.33.25-.28.55-.35.73-.35l.52.01c.16 0 .39-.06.61.46.24.57.8 1.93.87 2.07.07.14.12.3.02.48-.09.18-.14.29-.28.45l-.42.49c-.14.14-.28.29-.12.57.16.28.71 1.17 1.52 1.9 1.04.92 1.93 1.21 2.2 1.35.28.14.43.12.59-.07.16-.19.68-.79.86-1.07.18-.28.36-.23.61-.14.24.09 1.56.74 1.83.87.27.14.45.21.52.32.06.11.06.66-.18 1.33z"/>
        </svg>
        {/* Pulse ring */}
        <motion.div className="absolute inset-0 rounded-full"
          style={{ border: '2px solid rgba(37,211,102,0.5)' }}
          animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.a>
    </section>
  );
};

export default VoiceAISection;
