import React from 'react';
import { Star } from 'lucide-react';

const WORDS = [
  'Knitting',
  'Dyeing',
  'Printing',
  'Finishing',
  'Garmenting',
  'Retail',
  'Innovation',
  'Sustainability'
];

const MarqueeBand = () => {
  const loop = [...WORDS, ...WORDS, ...WORDS, ...WORDS];
  return (
    <section className="relative w-full py-8 md:py-10 border-y border-[#E9E2D5] bg-[#F4EFE4] overflow-hidden">
      <div className="marquee-track gap-12 items-center">
        {loop.map((w, i) => (
          <div key={i} className="flex items-center gap-12 shrink-0">
            <span className="font-display text-[42px] md:text-[64px] leading-none italic text-[#14100B] whitespace-nowrap">
              {w}
            </span>
            <Star size={20} className="text-[#B8534A]" strokeWidth={1.2} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBand;
