import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { businesses } from '../data/mock';

const PAD_STYLE = {
  paddingLeft: 'max(24px, calc((100vw - 1400px) / 2 + 24px))',
  paddingRight: 'max(24px, calc((100vw - 1400px) / 2 + 24px))',
  scrollPaddingLeft: 'max(24px, calc((100vw - 1400px) / 2 + 24px))'
};

const BusinessesSection = () => {
  const scrollerRef = useRef(null);
  const [active, setActive] = useState(0);

  const getPadLeft = (node) =>
    parseFloat(getComputedStyle(node).paddingLeft) || 0;

  const scrollToIdx = useCallback((i) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.children[i];
    if (!card) return;
    const pad = getPadLeft(node);
    node.scrollTo({ left: Math.max(0, card.offsetLeft - pad), behavior: 'smooth' });
  }, []);

  const step = (dir) => {
    const node = scrollerRef.current;
    if (!node) return;
    const next = Math.max(0, Math.min(businesses.length - 1, active + dir));
    scrollToIdx(next);
  };

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const pad = getPadLeft(node);
        const sl = node.scrollLeft + pad;
        const children = Array.from(node.children);
        let nearest = 0;
        let min = Infinity;
        children.forEach((c, i) => {
          const d = Math.abs(c.offsetLeft - sl);
          if (d < min) { min = d; nearest = i; }
        });
        setActive(nearest);
        ticking = false;
      });
    };
    node.addEventListener('scroll', onScroll, { passive: true });
    return () => node.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative py-24 md:py-32 bg-[#FAFAF7]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow mb-4">&mdash; Our Businesses</div>
            <h2 className="reveal font-display text-[clamp(34px,5vw,68px)] leading-[1.05] text-[#14100B] max-w-[720px]">
              Spanning <span className="italic text-[#B8534A]">industries</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => step(-1)}
              disabled={active === 0}
              aria-label="Previous"
              className="w-11 h-11 rounded-full border border-[#D7CFBF] flex items-center justify-center disabled:opacity-40 hover:bg-[#14100B] hover:text-[#FAFAF7] hover:border-[#14100B] transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => step(1)}
              disabled={active === businesses.length - 1}
              aria-label="Next"
              className="w-11 h-11 rounded-full border border-[#D7CFBF] flex items-center justify-center disabled:opacity-40 hover:bg-[#14100B] hover:text-[#FAFAF7] hover:border-[#14100B] transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6"
        style={PAD_STYLE}
      >
        {businesses.map((b) => (
          <a
            key={b.id}
            href="#"
            className="biz-card card-soft snap-start group relative shrink-0 w-[80vw] sm:w-[55vw] md:w-[42vw] lg:w-[32vw] aspect-[3/4] bg-white"
          >
            <img src={b.image} alt={b.title} className="biz-image absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

            <div className="absolute top-5 left-5 right-5 flex items-start justify-between text-white">
              <span className="font-mono-soft text-[11px] tracking-[0.3em] opacity-80">{b.id}</span>
              <div className="w-9 h-9 rounded-full border border-white/70 flex items-center justify-center backdrop-blur-sm">
                <ArrowUpRight size={15} className="text-white" />
              </div>
            </div>

            <div className="absolute left-5 right-5 bottom-5 text-white">
              <h3 className="font-display text-[24px] md:text-[28px] leading-tight">{b.title}</h3>
              <div className="biz-overlay mt-3">
                <p className="text-[13px] leading-[1.6] opacity-90 max-w-[360px]">{b.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mt-6 flex items-center gap-3">
        {businesses.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIdx(i)}
            aria-label={`Go to business ${i + 1}`}
            className={`h-[3px] transition-all duration-500 rounded-full ${
              active === i ? 'w-12 bg-[#14100B]' : 'w-6 bg-[#D7CFBF]'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default BusinessesSection;
