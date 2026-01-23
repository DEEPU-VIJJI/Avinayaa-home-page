
import React from 'react';

interface Mission {
  id: string;
  category: string;
  title: string;
  image: string;
  accent: 'primary' | 'secondary';
}

const missions: Mission[] = [
  { 
    id: '01', 
    category: 'Alpha Quadrant', 
    title: 'Code Cosmo', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhSrQacDIo8LMZaN9FsKWiInKlDxtza8Xcg2TKdMjXrMGMEWmKsUdDmKu8a-1pYAED6l9W0TzKFPixTUVR2z1k2kw1qFDBmHglxWZdUfkx7tRbQjnvWrNPufFkjgT_TphRbK3KFdlMFFYFDlZJn1vO_1UCy6kzNlMKIP_yZn1BA3WVXEzEFo3hoTg1go6UegFUR1SSGT8xHPINFXBQ9_5t5JqTWTEpC5OpRzqBosh3Pg8mqAMGByztlXev8zgNseWYP3SpY3-B-VA',
    accent: 'primary'
  },
  { 
    id: '02', 
    category: 'Defense Grid', 
    title: 'Cyber Sentinel', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGZLU9CVGjuX5CHggFU1_qfydLOfaWQiKBcaxlGVaUhruBXa6eDyhbe5Jjo96TPPv5gATxr1uR8RBm8SXsKwCkMyRvwEz7qpF39VmJZFGU6bnYIScr2-efjQ6t_OfvbRQWD8grKa654FfAnGgz9rgZLeUVIyTG7BuNme3QFLAQa41F2JCfqao2OpI0Pzw13A2o4aMeRYISYnEfgjFx3wTZ9VxPXgBcx0Rhb8gEtVRYiP7_H79kVJz0mUbuet-EkkjyK94T9sKOTrg',
    accent: 'secondary'
  },
  { 
    id: '03', 
    category: 'Industrial Hub', 
    title: 'Robo Wars', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZrM9W1cyUhRXtftFgmgR_zvp6IWzv6bK42rCWUSNmM8m5P-p1ZblAGxLlkxF8g-KP8uugrD47lGXVlNjquMnV2iKX2ji2UL0XBR5ePSuArzk4QUrJ06X2rfPEykoa8lWH8z4Urv6pJHF77WCNZHlXb50gVBCfLEhr1Y4BGky8LfkyixpswxIfHhSCmy9-xUMC8aCT892pB6NO0dZFbQYnNPoQjO009E9ZtmaZI127Q4YlEFDYqn140bqbnqRqYwCX5Y2m91s_VgE',
    accent: 'primary'
  },
  { 
    id: '04', 
    category: 'Core Relay', 
    title: 'Circuit Saga', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdbkVSfFRjBu7-t1xZvrETVB1yZpiPSYsp_mNeJHvvbmZ-wrn6mbIGxK7nB1Vbz8m6xdaDD7hFtkwGFFyFCr0gBnrFH0SOwYbZl9xaOsu8UJl0xsj37i4-9rHCZGFOG7YXVF9hzS_NphaBwQxNTqwxsi1C9vvxc5IBCnWkqZom4yRXHzmlSUO33y_F4_O7KGsyL5ZVoaPeJ-l9WneaaA5MLxtmHcuUYKTHLU9f6W_UIIQqTHQjG7arSGMT4ZCerEBXEx8UTHMBCCw',
    accent: 'primary'
  },
  { 
    id: '05', 
    category: 'Visual Array', 
    title: 'Pixel Space', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx1lMHbT1JMplF86wEqN5z_ordpxLnI3--ftOOKfsW6XkUSKtShFfsNJBVoGI8JDWzZP7Or2G6MhJ9yQffH7QqLa0gjVlRdcQxwPR0QYOuFv64-ingWCCV0PrDGpmXvDMVpbLqMqhL7YSgqJFwG1l4U6aI2fizxI0wo23UzIMeuLDnKmCBL4N85t7x57gCtPo0lAazNNC1rL2rMsXBG88YUmMtLkKLs3r_LLWhTsV1DG8Ju8mV9d-IqYDcwEhx6_zm2wfLGpbP8Jo',
    accent: 'secondary'
  },
  { 
    id: '06', 
    category: 'Combat Sim', 
    title: 'Galactic Gamers', 
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjuzHxoo2P6JoVYFY5zpcs8QqLIVNSbZCPpjC3ehN7noL4MgmuzJwC1cpOiHBilTvFPI-_XciA44ZiO9AHzyeMrsacy484QkVLv5M55GD2-U-hN7naH2RN1worrH6Mg5RZg47QhNOzN086QaymvJTXgc2MxU6GNLNGgsCTEA6fALP00e3Yo5ecojKkE95XtCM0jgFGzHsqJ21FUXll2sMmtEaeW37tO4m5KXooBSaxJzEcI3Ql8s_-pxForzWNQPEpPGsJ5NohaYY',
    accent: 'secondary'
  },
];

export const MissionManifest: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-4 tracking-tighter text-center">
            MISSION <span className="text-primary">MANIFEST</span>
          </h2>
          <p className="text-gray-500 tracking-[0.4em] uppercase text-xs md:text-sm text-center">
            Navigate the planetary challenges
          </p>
          <div className="w-px h-24 bg-gradient-to-b from-primary to-transparent mt-12"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 lg:gap-32">
          {missions.map((mission) => (
            <div key={mission.id} className="flex flex-col items-center group cursor-pointer">
              <div className="relative w-64 h-64 md:w-72 md:h-72 mission-circle mb-10 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-full scale-[0.98]"></div>
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all duration-700">
                   <img 
                    src={mission.image} 
                    alt={mission.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                  />
                </div>
              </div>

              <div className="text-center">
                <span className={`text-[10px] font-display font-bold tracking-[0.4em] uppercase mb-2 block ${mission.accent === 'primary' ? 'text-primary' : 'text-secondary'}`}>
                  {mission.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-black text-white mb-6 uppercase tracking-wider">
                  {mission.title}
                </h3>
                <a className="inline-flex items-center gap-2 text-[10px] font-display font-bold text-white uppercase tracking-[0.3em] group-hover:text-primary transition-all">
                  Enter Orbit <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 flex justify-center">
          <button className="px-12 py-4 border border-white/10 hover:border-primary/50 text-white text-[10px] font-display font-black uppercase tracking-[0.5em] transition-all bg-white/[0.02] hover:bg-primary/5 backdrop-blur-sm">
            Expand Navigation Chart
          </button>
        </div>
      </div>
    </section>
  );
};
