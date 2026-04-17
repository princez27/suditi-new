import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { annualReport } from '../data/mock';

const AnnualReportSection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-[#FAFAF7]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 reveal">
            <div className="relative rounded-[22px] overflow-hidden card-soft aspect-[4/5]">
              <img src={annualReport.image} alt="Annual report cover" className="w-full h-full object-cover" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="font-mono-soft text-[10px] tracking-[0.3em] uppercase opacity-90">
                  Integrated Annual Report
                </div>
                <div className="font-display text-[44px] leading-none mt-2">{annualReport.year}</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 reveal">
            <h3 className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.1] text-[#14100B]">
              {annualReport.title}
              <br />
              <span className="italic text-[#B8534A]">{annualReport.year}</span>
            </h3>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#4A4038] max-w-[620px]">
              {annualReport.body}
            </p>
            <a href="#" className="link-underline mt-10 inline-flex text-[13px] tracking-[0.22em] uppercase text-[#14100B]">
              read annual report <ArrowUpRight size={16} className="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnnualReportSection;
