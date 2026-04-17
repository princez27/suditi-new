import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { sustainability } from '../data/mock';

const SustainabilitySection = () => {
  const [active, setActive] = useState(0);
  const item = sustainability[active];

  return (
    <section className="relative py-24 md:py-32 bg-[#F4EFE4]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="eyebrow mb-4">— Sustainability</div>
        <h2 className="reveal font-display text-[clamp(34px,5vw,68px)] leading-[1.05] text-[#14100B] max-w-[720px]">
          Being <span className="italic text-[#B8534A]">fundamentally right</span>
        </h2>
        <p className="mt-6 text-[15px] leading-[1.75] text-[#4A4038] max-w-[620px] reveal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
          labore. We leverage six virtuous cycles, creating opportunities and fulfilling our
          responsibility to the planet and society.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 reveal">
          <a href="#" className="link-underline text-[12px] tracking-[0.22em] uppercase text-[#14100B]">
            know more <ArrowUpRight size={14} className="arrow" />
          </a>
          <a href="#" className="link-underline text-[12px] tracking-[0.22em] uppercase text-[#14100B]">
            <FileText size={14} /> read sustainability report
          </a>
        </div>

        {/* Tabs */}
        <div className="mt-16 flex gap-2 md:gap-4 flex-wrap">
          {sustainability.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full border transition-all duration-500 text-[12px] tracking-[0.22em] uppercase ${
                active === i
                  ? 'bg-[#14100B] text-[#FAFAF7] border-[#14100B]'
                  : 'bg-transparent text-[#14100B] border-[#D7CFBF] hover:border-[#14100B]'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="mt-10 grid md:grid-cols-12 gap-8 items-stretch">
          <div
            key={`img-${active}`}
            className="md:col-span-7 relative aspect-[16/10] rounded-[22px] overflow-hidden card-soft"
            style={{ animation: 'fadeIn 0.9s cubic-bezier(0.22,1,0.36,1) both' }}
          >
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            <div
              className="absolute top-5 left-5 w-24 h-24 rounded-full blob opacity-80"
              style={{
                background: `radial-gradient(circle, ${item.accent} 0%, transparent 70%)`
              }}
            />
          </div>

          <div
            key={`content-${active}`}
            className="md:col-span-5 bg-white rounded-[22px] p-8 md:p-10 card-soft flex flex-col"
            style={{ animation: 'fadeIn 0.9s 0.1s cubic-bezier(0.22,1,0.36,1) both' }}
          >
            <h3 className="font-display text-[34px] text-[#14100B] capitalize">{item.title}</h3>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#4A4038]">{item.desc}</p>

            <div className="mt-8 flex flex-col gap-6">
              {item.stats.map((st, i) => (
                <div key={i} className="border-t border-[#E9E2D5] pt-5">
                  <div className="text-[10px] tracking-[0.22em] uppercase text-[#7A6F62]">{st.label}</div>
                  <div className="flex items-baseline gap-3 mt-2">
                    <span className="font-display text-[44px] leading-none text-[#14100B]">{st.value}</span>
                    <span className="text-[13px] tracking-[0.15em] uppercase text-[#B8534A]">{st.unit}</span>
                  </div>
                  <div className="mt-2 text-[12px] text-[#4A4038]">{st.caption}</div>
                </div>
              ))}
            </div>

            <a href="#" className="link-underline mt-auto pt-8 text-[12px] tracking-[0.22em] uppercase text-[#14100B]">
              know more <ArrowUpRight size={14} className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
