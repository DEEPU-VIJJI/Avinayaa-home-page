
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-32 pb-12 bg-cosmic-void border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-32">
          {/* Brand Info */}
          <div>
            <span className="text-2xl font-display font-black tracking-[0.25em] text-white block mb-8">
              AVINYAA<span className="text-primary">26</span>
            </span>
            <p className="text-gray-500 text-sm font-light leading-relaxed tracking-wide">
              Mission Control for the next generation of interstellar innovators. Building the bridges to infinity.
            </p>
          </div>

          {/* Logistics */}
          <div>
            <h4 className="text-[10px] font-display font-black mb-10 text-primary uppercase tracking-[0.5em]">Logistics</h4>
            <ul className="space-y-4">
              {['Missions', 'Training', 'Sponsors', 'Protocols'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs font-bold text-gray-400 hover:text-white transition-colors tracking-[0.3em] uppercase font-display">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Freq Channels */}
          <div>
            <h4 className="text-[10px] font-display font-black mb-10 text-primary uppercase tracking-[0.5em]">Freq Channels</h4>
            <ul className="space-y-4">
              {['Interlink', 'Data Terminal', 'Signal Beam', 'Archive'].map(item => (
                <li key={item}>
                  <a href="#" className="text-xs font-bold text-gray-400 hover:text-white transition-colors tracking-[0.3em] uppercase font-display">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates */}
          <div>
            <h4 className="text-[10px] font-display font-black mb-10 text-primary uppercase tracking-[0.5em]">Coordinates</h4>
            <address className="not-italic text-sm text-gray-500 mb-6 font-light leading-relaxed tracking-wide uppercase">
              Sector 7G, Innovation Hub<br />
              Orbital Tech Campus
            </address>
            <p className="text-white font-display font-black text-lg tracking-[0.2em] break-all">
              COMM@AVINYAA.SPACE
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[9px] font-display font-bold tracking-[0.5em] uppercase text-center md:text-left">
            © 2026 STARDUST COMMAND. ALL SYSTEMS GO.
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-gray-600 hover:text-white text-[9px] font-display font-bold tracking-[0.5em] uppercase transition-colors">Legal</a>
            <a href="#" className="text-gray-600 hover:text-white text-[9px] font-display font-bold tracking-[0.5em] uppercase transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
