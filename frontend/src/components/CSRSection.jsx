import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { csrPillars } from '../data/mock';

const CSRSection = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative py-24 md:py-32 bg-[#FAFAF7]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="eyebrow mb-4">— Corporate Social Responsibility</div>
        <h2 className="reveal font-display text-[clamp(34px,5vw,68px)] leading-[1.05] text-[#14100B] max-w-[820px]">
          Giving back to <span className="italic text-[#B8534A]">the society</span>
        </h2>
        <p className="mt-6 text-[15px] leading-[1.75] text-[#4A4038] max-w-[620px] reveal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua — supporting education, culture, environment, and livelihoods.
        </p>

        {/* Accordion list */}
        <div className="mt-14 border-t border-[#E9E2D5]">
          {csrPillars.map((p, i) => {
            const isOpen = open === i;
            return (
              <div key={p.key} className="border-b border-[#E9E2D5]">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono-soft text-[12px] tracking-[0.24em] text-[#B8534A]">
                      0{i + 1}
                    </span>
                    <span className="font-display text-[28px] md:text-[42px] text-[#14100B] capitalize">
                      {p.title}
                    </span>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full border border-[#D7CFBF] flex items-center justify-center transition-transform duration-500 ${
                      isOpen ? 'rotate-45 bg-[#14100B] border-[#14100B]' : 'rotate-0'
                    }`}
                  >
                    <span
                      className={`text-[20px] leading-none ${
                        isOpen ? 'text-[#FAFAF7]' : 'text-[#14100B]'
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>
                <div
                  className="overflow-hidden transition-all duration-700"
                  style={{ maxHeight: isOpen ? '800px' : '0px' }}
                >
                  <div className="grid md:grid-cols-12 gap-8 pb-10">
                    <div className="md:col-span-5 aspect-[4/3] rounded-[18px] overflow-hidden">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="md:col-span-7 flex flex-col gap-6">
                      <p className="text-[14px] leading-[1.75] text-[#4A4038]">{p.desc}</p>
                      <div className="grid sm:grid-cols-2 gap-6">
                        {p.stats.map((st, si) => (
                          <div key={si} className="border-l-2 border-[#B8534A] pl-5">
                            <div className="text-[10px] tracking-[0.22em] uppercase text-[#7A6F62]">
                              {st.prefix}
                            </div>
                            <div className="flex items-baseline gap-2 mt-2">
                              <span className="font-display text-[36px] leading-none text-[#14100B]">
                                {st.value}
                              </span>
                              <span className="text-[12px] tracking-[0.18em] uppercase text-[#B8534A]">
                                {st.unit}
                              </span>
                            </div>
                            <div className="mt-2 text-[12px] text-[#4A4038]">{st.caption}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <a href="#" className="link-underline mt-14 inline-flex text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
          know more <ArrowUpRight size={16} className="arrow" />
        </a>
      </div>
    </section>
  );
};

export default CSRSection;
