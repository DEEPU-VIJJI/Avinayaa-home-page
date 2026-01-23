
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled, isDark, toggleTheme }) => {
  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? (isDark ? 'bg-black/90' : 'bg-white/90') + ' backdrop-blur-md py-4 border-b ' + (isDark ? 'border-white/10' : 'border-black/10') : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 md:px-16 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-10 h-10 flex items-center justify-center border border-primary/30 group-hover:border-primary transition-colors bg-primary/5">
            <span className="material-symbols-outlined text-primary text-xl font-bold">rocket_launch</span>
          </div>
          <span className={`text-base font-display font-black tracking-[0.3em] ${isDark ? 'text-white' : 'text-gray-900'}`}>
            AVINYAA<span className="text-primary">'26</span>
          </span>
        </div>



        <div className="hidden lg:flex items-center gap-16">
          {['Home', 'Mission', 'Tactical', 'Comms'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`relative text-[10px] font-display font-bold ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} transition-all tracking-[0.5em] uppercase group`}
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* System Status - Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`flex items-center gap-2 px-6 py-2 border ${isDark ? 'border-primary/40 bg-black/40' : 'border-primary/40 bg-white/40'} rounded-full backdrop-blur-md transition-all hover:scale-105`}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          <span className="text-primary tracking-[0.5em] text-[9px] font-bold uppercase font-display">
            {isDark ? 'Red Chip' : 'White Chip'}
          </span>
        </button>

        {/* Action Button */}
        <div className="flex items-center gap-8">
          <button className={`hidden sm:flex items-center gap-2 text-[10px] font-display font-bold ${isDark ? 'text-gray-500 hover:text-primary' : 'text-gray-600 hover:text-primary'} tracking-[0.3em] uppercase transition-colors`}>
            <span className="material-symbols-outlined text-sm">login</span> Access
          </button>
          <button className="relative px-6 py-2.5 bg-primary/10 border border-primary/50 hover:bg-primary transition-all group">
            <span className="relative z-10 text-[10px] font-display font-black tracking-[0.3em] uppercase text-white">
              Command Center
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
