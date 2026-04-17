import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { heroSlides } from '../data/mock';
import { useSmoothParallax } from '../hooks/useSmoothParallax';

/**
 * Arvind-style rotating hero.
 * Smooth parallax via rAF + lerp for both scroll and mouse motion.
 */
const HeroSlider = () => {
  const [idx, setIdx] = useState(0);
  const { sectionRef, register } = useSmoothParallax(0.08);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroSlides.length), 6500);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[idx];

  const headline = useMemo(() => {
    const lines = [slide.titleLine1, slide.titleLine2, slide.titleLine3];
    return lines.map((line, li) => {
      const words = line.split(' ');
      return (
        <div key={li} className="overflow-hidden">
          <div
            className="flex flex-wrap gap-x-3"
            style={{
              animation: `riseUp 0.9s ${li * 0.12}s cubic-bezier(0.22,1,0.36,1) both`
            }}
          >
            {words.map((w, wi) => {
              const clean = w.replace(/[.,]/g, '').toLowerCase();
              const em = slide.emphasis.some((e) => e.toLowerCase() === clean);
              return (
                <span
                  key={wi}
                  className={em ? 'italic text-[#B8534A]' : ''}
                  style={em ? { fontWeight: 600 } : {}}
                >
                  {w}
                </span>
              );
            })}
          </div>
        </div>
      );
    });
  }, [slide]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[92vh] overflow-hidden bg-[#FAFAF7]"
    >
      <style>{`
        @keyframes riseUp { from { transform: translateY(110%); } to { transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Top right meta */}
      <div className="absolute top-6 right-8 hidden md:flex flex-col items-end text-[10px] tracking-[0.3em] uppercase text-[#7A6F62] z-20">
        <span>Navi Mumbai &middot; India</span>
        <span className="mt-1">34 years &middot; 1991&mdash;2026</span>
      </div>

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,16,11,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,16,11,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />

      {/* Blob shape (scroll + mouse parallax) */}
      <div
        key={`blob-${slide.id}`}
        ref={register({ speedY: -140, mouseX: -22, mouseY: -22 })}
        className="absolute right-[-8%] top-[8%] w-[62vw] max-w-[880px] aspect-square blob ribbon will-change-transform"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${slide.shapeColor}, ${slide.shapeTint} 65%, transparent 80%)`,
          transition: 'background 1.4s ease'
        }}
      />

      {/* Subject image (foreground) */}
      <div
        ref={register({ speedY: 80, mouseX: 18, mouseY: 18 })}
        className="absolute right-[2%] md:right-[6%] top-[14%] w-[58vw] max-w-[640px] aspect-[4/5] rounded-[26px] overflow-hidden shadow-[0_40px_80px_-40px_rgba(20,16,11,0.3)] will-change-transform"
      >
        <img
          key={slide.image}
          src={slide.image}
          alt=""
          className="w-full h-full object-cover"
          style={{ animation: 'fadeIn 1.2s ease both' }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent" />
      </div>

      {/* Content column */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pt-[14vh] pb-24">
        <div
          ref={register({ speedY: -40, mouseX: 0, mouseY: 0 })}
          className="max-w-[640px] will-change-transform"
        >
          <div className="eyebrow mb-6" style={{ animation: 'fadeIn 0.8s both' }}>
            &mdash; {slide.eyebrow}
          </div>
          <h1 className="font-display text-[clamp(44px,7vw,108px)] leading-[0.98] text-[#14100B]">
            {headline}
          </h1>
          <p className="mt-8 text-[15px] leading-[1.7] text-[#4A4038] max-w-[520px]">{slide.body}</p>
          <a href="#" className="link-underline mt-10 inline-flex text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
            {slide.cta} <ArrowUpRight size={16} className="arrow" />
          </a>
        </div>

        {/* Slide indicators */}
        <div className="absolute left-6 md:left-10 bottom-12 flex items-center gap-3">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIdx(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="group flex items-center gap-2"
            >
              <span
                className={`h-[2px] transition-all duration-500 ${
                  i === idx ? 'w-14 bg-[#14100B]' : 'w-6 bg-[#D7CFBF]'
                }`}
              />
              <span
                className={`text-[10px] font-mono-soft tracking-[0.15em] transition-colors ${
                  i === idx ? 'text-[#14100B]' : 'text-[#B0A697]'
                }`}
              >
                0{i + 1}
              </span>
            </button>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute right-8 bottom-10 hidden md:flex flex-col items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#7A6F62]">
          <span>scroll</span>
          <div className="w-px h-12 bg-[#D7CFBF] relative overflow-hidden">
            <div className="scroll-cue-dot w-px h-3 bg-[#14100B] absolute left-0 top-0" />
          </div>
          <ArrowDown size={14} />
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
