import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { careers } from '../data/mock';
import { useSmoothParallax } from '../hooks/useSmoothParallax';

const CareersSection = () => {
  const { sectionRef, register } = useSmoothParallax(0.09);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-36 bg-[#FAFAF7] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 items-stretch">
          <div className="md:col-span-7 relative rounded-[26px] overflow-hidden aspect-[16/10] card-soft">
            <img
              ref={register({ speedY: 80, mouseX: 0, mouseY: 0, scale: 1.12 })}
              src={careers.image}
              alt="Careers"
              className="absolute inset-0 w-full h-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-transparent to-black/20" />
            <div
              ref={register({ speedY: -60, mouseX: -10, mouseY: 0 })}
              className="absolute -top-16 -right-16 w-[280px] h-[280px] rounded-full blob opacity-70 will-change-transform"
              style={{ background: 'radial-gradient(circle, #F5C9A1 0%, transparent 70%)' }}
            />
          </div>
          <div className="md:col-span-5 flex flex-col justify-center">
            <div className="eyebrow mb-4">&mdash; {careers.eyebrow}</div>
            <h2 className="font-display text-[clamp(34px,5vw,68px)] leading-[1.05] text-[#14100B]">
              Advancing <span className="italic text-[#B8534A]">Careers</span>
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#4A4038] max-w-[480px]">{careers.body}</p>
            <a href="#" className="link-underline mt-10 inline-flex text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
              work with us <ArrowUpRight size={16} className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
