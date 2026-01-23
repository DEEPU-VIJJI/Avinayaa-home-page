
import React from 'react';

const JOURNEY_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuDYNBl6WX0F-cTfAEWDhsA-KEIykt7zE54__Tn93FWIt48uJmh9SXntb0QZmH_YlOg6JdlIQOJ7slitSwimExvBgfXUqCtrVdh-KZHk3iov0xrcTDJHSyFjFEWfAeidtt5fIOb0dLgftjdVb4eF1bX123mISOSHq_HTZoN6xDItP1vuCRAiPtYmZUw7mJ-HKSU47nRBXuCLMfyPGi6mWrKLM21nj2Pw198FKg2KirkcExyYpiJIPbpghVg-YAuVw8XcyRnLaBGHf24";

export const FutureBanner: React.FC = () => {
  return (
    <section className="py-32 relative bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-7xl lg:text-8xl font-display font-black text-white mb-20 tracking-tighter text-center uppercase">
          The Future Is <span className="text-primary italic">Inevitable</span>
        </h2>

        <div className="relative w-full max-w-6xl mx-auto glass-card rounded-[3rem] md:rounded-[5rem] overflow-hidden p-3 md:p-6">
          <div className="relative h-[400px] md:h-[600px] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden">
            <img 
              src={JOURNEY_IMG} 
              alt="Interstellar Journey" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
              <div className="max-w-xl">
                <span className="text-primary font-display font-black uppercase tracking-[0.6em] text-[10px] mb-4 block">
                  Event Horizon Theme
                </span>
                <h3 className="text-3xl md:text-5xl lg:text-6xl font-display font-black text-white leading-[0.9] tracking-tighter uppercase">
                  The Velocity <br /> of Tomorrow
                </h3>
              </div>

              <button className="group relative px-10 py-5 bg-primary text-white text-[10px] font-display font-black rounded-none uppercase tracking-[0.5em] transition-all hover:scale-105 active:scale-95 shadow-2xl">
                Reserve Seat
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
