import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { groupWebsites } from '../data/mock';

const GroupWebsitesSection = () => {
  return (
    <section className="relative py-20 md:py-28 bg-[#F4EFE4]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between gap-8 mb-10">
          <div>
            <div className="eyebrow mb-3">— Our Ecosystem</div>
            <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] leading-[1.05] text-[#14100B]">
              Our Group <span className="italic text-[#B8534A]">Websites</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {groupWebsites.map((g) => (
            <a key={g.name} href="#" className="group relative block">
              <div className="relative overflow-hidden rounded-[14px] aspect-[4/5] card-soft">
                <img
                  src={g.image}
                  alt={g.name}
                  className="w-full h-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/0 border border-white/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={12} className="text-white" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-[12px] md:text-[13px] font-medium leading-tight">{g.name}</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GroupWebsitesSection;
