
import React from 'react';

const stats = [
  { id: '01', value: '15+', label: 'Tech Sectors', color: 'primary' },
  { id: '02', value: '10+', label: 'Research Labs', color: 'secondary' },
  { id: '03', value: '1K+', label: 'Space Cadets', color: 'gray-500' },
  { id: '04', value: '50K', label: 'Grant Pool', color: 'primary' },
];

export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 relative border-y border-white/5 bg-deep-space">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20">
          {stats.map((stat) => (
            <div key={stat.id} className="text-center group relative invisible">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-5xl md:text-7xl font-display font-black text-white/[0.03] group-hover:text-white/[0.06] transition-colors pointer-events-none">
                {stat.id}
              </div>
              <div className="text-4xl md:text-6xl font-display font-black text-white mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className={`text-[10px] uppercase tracking-[0.4em] font-bold ${stat.color === 'primary' ? 'text-primary' : stat.color === 'secondary' ? 'text-secondary' : 'text-gray-500'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
