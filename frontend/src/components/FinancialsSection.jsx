import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { financials } from '../data/mock';

const FinancialsSection = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-[#14100B] text-[#FAFAF7] overflow-hidden">
      {/* Soft accent blobs */}
      <div
        className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full blob opacity-40 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(244,181,174,0.4) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 -right-20 w-[460px] h-[460px] rounded-full blob opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,196,232,0.4) 0%, transparent 70%)',
          animationDelay: '4s'
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <div className="eyebrow mb-4 text-[#E6D9C5]">— Financials</div>
            <h2 className="font-display text-[clamp(34px,5vw,68px)] leading-[1.05]">
              Investors <span className="italic text-[#F4B5AE]">corner</span>
            </h2>
            <p className="mt-6 font-mono-soft text-[12px] tracking-[0.22em] uppercase text-[#B8AC95]">
              {financials.period} · {financials.heading}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#" className="link-underline text-[12px] tracking-[0.22em] uppercase text-[#FAFAF7]">
              <FileText size={14} /> read quarterly report
            </a>
            <a href="#" className="link-underline text-[12px] tracking-[0.22em] uppercase text-[#FAFAF7]">
              know more <ArrowUpRight size={14} className="arrow" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-14 gap-x-6">
          {financials.metrics.map((m, i) => (
            <div
              key={i}
              className={`border-t border-[#2A241B] pt-6 ${visible ? 'num-in' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-[10px] tracking-[0.22em] uppercase text-[#B8AC95]">{m.label}</div>
              <div className="flex items-baseline gap-2 mt-3">
                <span className="font-display text-[44px] md:text-[58px] leading-none">{m.value}</span>
                <span className="text-[14px] tracking-[0.15em] uppercase text-[#F4B5AE]">{m.unit}</span>
              </div>
              <div className="mt-3 text-[13px] text-[#E6D9C5]">{m.growth}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinancialsSection;
