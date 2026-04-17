import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSmoothParallax } from '../hooks/useSmoothParallax';

const FashioningSection = () => {
  const { sectionRef, register } = useSmoothParallax(0.09);

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      {/* Parallax floating ornamental shapes */}
      <div
        ref={register({ speedY: -180, mouseX: -10, mouseY: 0 })}
        className="absolute left-[6%] top-[18%] w-[180px] h-[180px] rounded-full opacity-60 blob ribbon will-change-transform"
        style={{ background: 'radial-gradient(circle, #F4B5AE 0%, #FDE8E4 70%)' }}
      />
      <div
        ref={register({ speedY: 220, mouseX: 14, mouseY: 0 })}
        className="absolute right-[10%] bottom-[12%] w-[220px] h-[220px] rounded-full opacity-50 blob ribbon will-change-transform"
        style={{
          background: 'radial-gradient(circle, #B8D8B6 0%, #E5F1E2 70%)',
          animationDelay: '3s'
        }}
      />
      <div
        ref={register({ speedY: -120, mouseX: 8, mouseY: 0 })}
        className="absolute right-[35%] top-[8%] w-[120px] h-[120px] rounded-full opacity-40 blob ribbon will-change-transform"
        style={{
          background: 'radial-gradient(circle, #A8C4E8 0%, #DCE8F7 70%)',
          animationDelay: '6s'
        }}
      />

      <div className="max-w-[1200px] mx-auto relative">
        <div className="eyebrow mb-6 reveal">&mdash; Our Story</div>
        <h2 className="reveal font-display text-[clamp(34px,5.2vw,72px)] leading-[1.08] text-[#14100B] max-w-[980px]">
          We are <span className="italic text-[#B8534A]">fashioning possibilities</span> with every thread we
          weave, every idea we shape, and every future we imagine together.
          <br />
          <span className="text-[#7A6F62]">Welcome to Suditi.</span>
        </h2>

        <div className="mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-10 reveal">
          <p className="text-[15px] leading-[1.75] text-[#4A4038] max-w-[520px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
          </p>
          <a href="#" className="link-underline text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
            know more <ArrowUpRight size={16} className="arrow" />
          </a>
        </div>

        {/* Stat ribbon */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 reveal">
          {[
            { v: '34', u: 'years', c: 'in textile manufacturing' },
            { v: '2,000T', u: 'knitting', c: 'annual fabric capacity' },
            { v: '12T', u: 'dyeing', c: 'daily output in colour' },
            { v: '6', u: 'capabilities', c: 'under a single roof' }
          ].map((s, i) => (
            <div key={i} className="flex flex-col gap-1 border-l border-[#D7CFBF] pl-5">
              <span className="font-display text-[44px] md:text-[56px] leading-none text-[#14100B]">{s.v}</span>
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#B8534A] mt-2">{s.u}</span>
              <span className="text-[12px] text-[#4A4038] mt-1">{s.c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FashioningSection;
