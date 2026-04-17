import React from 'react';
import { ArrowUp, Instagram, Linkedin, Twitter, Youtube, Facebook } from 'lucide-react';

const cols = [
  {
    title: 'Company',
    links: ['About Us', 'Leadership', 'Milestones', 'Careers', 'Contact']
  },
  {
    title: 'Businesses',
    links: ['Textile & Apparel', 'Retail', 'Advanced Materials', 'Environmental Solutions', 'Digital']
  },
  {
    title: 'Responsibility',
    links: ['Sustainability', 'CSR', 'Environment', 'Social', 'Governance']
  },
  {
    title: 'Investors',
    links: ['Overview', 'Financials', 'Annual Report', 'Quarterly Results']
  }
];

const Footer = () => {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="relative bg-[#14100B] text-[#E6D9C5]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-20 pb-10">
        {/* Top big mark */}
        <div className="flex items-start justify-between gap-8 pb-14 border-b border-[#2A241B]">
          <div>
            <div className="font-display text-[clamp(56px,12vw,180px)] leading-[0.9] text-[#FAFAF7]">
              suditi<span className="text-[#B8534A]">.</span>
            </div>
            <div className="mt-4 font-mono-soft text-[11px] tracking-[0.3em] uppercase text-[#B8AC95]">
              Weaving India’s wardrobe · Since 1991
            </div>
          </div>
          <button
            onClick={toTop}
            className="shrink-0 flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-[#E6D9C5] hover:text-[#FAFAF7] transition-colors"
          >
            <span>scroll to top</span>
            <span className="w-10 h-10 rounded-full border border-[#E6D9C5] flex items-center justify-center">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 py-14">
          {cols.map((c) => (
            <div key={c.title} className="flex flex-col gap-3">
              <div className="text-[10px] tracking-[0.28em] uppercase text-[#B8534A] mb-2">{c.title}</div>
              {c.links.map((l) => (
                <a key={l} href="#" className="text-[13px] text-[#E6D9C5] hover:text-[#FAFAF7] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-3">
            <div className="text-[10px] tracking-[0.28em] uppercase text-[#B8534A] mb-2">Registered Office</div>
            <p className="text-[13px] leading-[1.7] text-[#E6D9C5]">
              Suditi Industries Ltd.
              <br />
              Navi Mumbai, Maharashtra
              <br />
              India – 400 705
            </p>
            <a href="#" className="text-[13px] mt-2 text-[#E6D9C5] hover:text-[#FAFAF7]">
              investor@suditi.in
            </a>
          </div>
        </div>

        {/* Socials + bottom bar */}
        <div className="pt-8 border-t border-[#2A241B] flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {[Instagram, Linkedin, Twitter, Youtube, Facebook].map((Ic, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-[#2A241B] flex items-center justify-center hover:bg-[#FAFAF7] hover:text-[#14100B] hover:border-[#FAFAF7] transition-colors"
              >
                <Ic size={15} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] tracking-[0.18em] uppercase text-[#B8AC95]">
            <span>© {new Date().getFullYear()} Suditi Industries Ltd.</span>
            <a href="#" className="hover:text-[#FAFAF7]">Privacy</a>
            <a href="#" className="hover:text-[#FAFAF7]">Terms</a>
            <a href="#" className="hover:text-[#FAFAF7]">Cookie Policy</a>
            <span>Prototype · Lorem content</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
