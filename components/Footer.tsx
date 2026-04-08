
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      {/* Exhaust Smoke Animation placeholder */}
      <div className="absolute bottom-0 left-0 w-full h-40 pointer-events-none opacity-20">
         <motion.div 
           animate={{ x: [-100, 1000], opacity: [0, 1, 0] }}
           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
           className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent blur-3xl"
         />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-red-600 flex items-center justify-center rounded-lg">
                <span className="font-display font-black text-white">V</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white">VELOCE</span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8">
              The evolution of Italian performance. Since 1994, pushing the boundaries of what is possible on four wheels.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'YT'].map(social => (
                <button key={social} className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-[10px] text-white/60 hover:bg-white hover:text-black transition-all">
                  {social}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-8">Experience</h4>
            <ul className="space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-red-600 transition-colors">Configurator</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Test Drive</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Certified Pre-owned</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Dealer Locator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-8">Engineering</h4>
            <ul className="space-y-4 text-white/40 text-sm font-medium">
              <li><a href="#" className="hover:text-red-600 transition-colors">V-Series Lab</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Aerodynamics</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Engine Specs</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-widest mb-8">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6">Receive exclusive updates on new models and track events.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-white/5 border border-white/10 p-3 rounded-l-lg text-sm w-full focus:outline-none focus:border-red-600 transition-all" />
              <button className="bg-red-600 px-6 rounded-r-lg text-white font-display font-bold uppercase text-xs">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs uppercase tracking-widest">
            © 2024 VELOCE AUTOMOTIVE S.P.A. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-white/20 text-[10px] uppercase tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookies</a>
            <a href="#" className="hover:text-white">Legal Information</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
