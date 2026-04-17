import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { newsroom } from '../data/mock';

const PAD_STYLE = {
  paddingLeft: 'max(24px, calc((100vw - 1400px) / 2 + 24px))',
  paddingRight: 'max(24px, calc((100vw - 1400px) / 2 + 24px))',
  scrollPaddingLeft: 'max(24px, calc((100vw - 1400px) / 2 + 24px))'
};

const NewsroomSection = () => {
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
    const next = Math.max(0, Math.min(newsroom.length - 1, active + dir));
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
    <section className="relative py-24 md:py-32 bg-[#F4EFE4]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <div className="eyebrow mb-4">&mdash; Updates</div>
            <h2 className="reveal font-display text-[clamp(34px,5vw,68px)] leading-[1.05] text-[#14100B]">
              Newsroom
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
              disabled={active === newsroom.length - 1}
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
        className="no-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8"
        style={PAD_STYLE}
      >
        {newsroom.map((n) => (
          <a
            key={n.id}
            href="#"
            className="group shrink-0 w-[80vw] sm:w-[52vw] md:w-[36vw] lg:w-[26vw] snap-start flex flex-col"
          >
            <div className="relative aspect-[4/5] rounded-[18px] overflow-hidden card-soft">
              <img
                src={n.image}
                alt={n.title}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.06]"
              />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] tracking-[0.22em] uppercase text-[#14100B]">
                {n.tag}
              </div>
              <div className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center">
                <ArrowUpRight size={15} className="text-[#14100B]" />
              </div>
            </div>
            <h3 className="mt-6 font-display text-[22px] leading-[1.25] text-[#14100B] group-hover:text-[#B8534A] transition-colors">
              {n.title}
            </h3>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#4A4038]">{n.desc}</p>
          </a>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mt-10 flex items-center justify-between">
        <a href="#" className="link-underline text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
          view all updates <ArrowUpRight size={15} className="arrow" />
        </a>
        <div className="flex items-center gap-2">
          {newsroom.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIdx(i)}
              aria-label={`Go to news ${i + 1}`}
              className={`h-[2px] transition-all duration-500 rounded-full ${
                active === i ? 'w-10 bg-[#14100B]' : 'w-4 bg-[#D7CFBF]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsroomSection;
