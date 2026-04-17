import React, { useEffect, useState } from 'react';
import { Menu, Search, Globe, X, ChevronDown } from 'lucide-react';
import { navLinks } from '../data/mock';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top utility strip */}
      <div className="hidden md:flex w-full justify-end gap-6 px-8 py-2 text-[11px] tracking-[0.18em] uppercase text-[#7A6F62] border-b border-[#E9E2D5] bg-[#FAFAF7]">
        <a href="#" className="hover:text-[#14100B] transition-colors">Investors</a>
        <a href="#" className="hover:text-[#14100B] transition-colors">Newsroom</a>
        <a href="#" className="hover:text-[#14100B] transition-colors">Careers</a>
        <a href="#" className="hover:text-[#14100B] transition-colors">Contact</a>
        <span className="flex items-center gap-1.5"><Globe size={12} /> EN</span>
      </div>

      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled ? 'bg-[#FAFAF7]/85 backdrop-blur-md border-b border-[#E9E2D5]' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-[#14100B] flex items-center justify-center text-[#FAFAF7] font-serif text-lg">s</div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[22px] text-[#14100B] tracking-tight">suditi</span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-[#7A6F62]">est. 1991</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <div key={l.label} className="relative group">
                <button className="flex items-center gap-1 text-[12px] tracking-[0.18em] uppercase text-[#14100B] hover:text-[#B8534A] transition-colors py-2">
                  {l.label}
                  <ChevronDown size={13} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                </button>
                <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="min-w-[220px] bg-white border border-[#E9E2D5] rounded-lg shadow-[0_20px_50px_-20px_rgba(20,16,11,0.2)] overflow-hidden">
                    {l.children.map((c) => (
                      <a
                        key={c}
                        href="#"
                        className="block px-5 py-3 text-[13px] text-[#14100B] hover:bg-[#F4EFE4] hover:pl-6 transition-all"
                      >
                        {c}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-[#F4EFE4] rounded-full transition-colors">
              <Search size={18} className="text-[#14100B]" />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 hover:bg-[#F4EFE4] rounded-full transition-colors"
            >
              <Menu size={20} className="text-[#14100B]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-[#FAFAF7] overflow-y-auto">
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9E2D5]">
            <span className="font-display text-xl">suditi</span>
            <button onClick={() => setOpen(false)} className="p-2">
              <X size={22} />
            </button>
          </div>
          <nav className="px-6 py-8 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href="#"
                className="py-4 border-b border-[#E9E2D5] text-[15px] tracking-[0.18em] uppercase text-[#14100B]"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Navbar;
