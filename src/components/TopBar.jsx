import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';

const GOLD = '#FDB514';

const TopBar = () => {
  return (
    <div className="w-full bg-[#0B0F16] border-b border-[#FDB514]/20 py-2.5 px-4 md:px-8 flex items-center justify-between relative z-[60] overflow-hidden">
      {/* Subtle Glow Background */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FDB514]/40 to-transparent shadow-[0_0_10px_#FDB514]" />
      
      {/* Left: Contact Info */}
      <div className="hidden lg:flex items-center gap-6">
        <div className="flex items-center gap-2 text-[11px] font-body text-white/80 hover:text-[#FDB514] transition-colors cursor-pointer group">
          <Mail className="w-3.5 h-3.5 text-[#FDB514] group-hover:scale-110 transition-transform" />
          <span>hello@websiteclub.com</span>
        </div>
        
        <div className="w-[1px] h-3 bg-[#FDB514]/30" />
        
        <div className="flex items-center gap-2 text-[11px] font-body text-white/80 hover:text-[#FDB514] transition-colors cursor-pointer group">
          <Phone className="w-3.5 h-3.5 text-[#FDB514] group-hover:scale-110 transition-transform" />
          <span>+91 98765 43210</span>
        </div>

        <div className="w-[1px] h-3 bg-[#FDB514]/30" />

        <div className="flex items-center gap-2 text-[11px] font-body text-white/80 group">
          <MapPin className="w-3.5 h-3.5 text-[#FDB514] group-hover:scale-110 transition-transform" />
          <span>India / Remote Worldwide</span>
        </div>

        <div className="w-[1px] h-3 bg-[#FDB514]/30" />

        <div className="flex items-center gap-2 text-[11px] font-body text-white/80 group">
          <Clock className="w-3.5 h-3.5 text-[#FDB514] group-hover:scale-110 transition-transform" />
          <span>Mon – Fri: 9AM – 6PM | Sat: 10AM – 2PM</span>
        </div>
      </div>

      {/* Mobile Version (Simplified) */}
      <div className="lg:hidden flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[10px] text-white/80">
          <Phone className="w-3 h-3 text-[#FDB514]" />
          <span>+91 98765 43210</span>
        </div>
      </div>

      {/* Right: Social Icons */}
      <div className="flex items-center gap-3">
        {[
          { icon: <Facebook className="w-3.5 h-3.5" />, link: '#' },
          { icon: <Linkedin className="w-3.5 h-3.5" />, link: '#' },
          { icon: <Twitter className="w-3.5 h-3.5" />, link: '#' },
          { icon: <Instagram className="w-3.5 h-3.5" />, link: '#' }
        ].map((social, i) => (
          <a 
            key={i} 
            href={social.link}
            className="w-7 h-7 rounded-full border border-[#FDB514]/30 flex items-center justify-center text-[#FDB514] hover:bg-[#FDB514] hover:text-black transition-all hover:scale-110 shadow-[0_0_10px_rgba(253,181,20,0.1)]"
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default TopBar;
