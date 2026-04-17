import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const CookieBanner = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('suditi-cookies');
    if (!accepted) {
      const t = setTimeout(() => setShow(true), 1800);
      return () => clearTimeout(t);
    }
  }, []);

  const handle = (val) => {
    localStorage.setItem('suditi-cookies', val);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-5 left-5 right-5 md:left-auto md:right-8 md:bottom-8 md:max-w-[420px] z-[80]">
      <div className="bg-white/95 backdrop-blur-md border border-[#E9E2D5] rounded-2xl p-6 shadow-[0_20px_50px_-20px_rgba(20,16,11,0.3)] relative">
        <button
          onClick={() => handle('rejected')}
          aria-label="close"
          className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-[#F4EFE4]"
        >
          <X size={14} />
        </button>
        <div className="font-display text-[18px] text-[#14100B]">We value your privacy</div>
        <p className="mt-2 text-[12.5px] leading-[1.6] text-[#4A4038]">
          We use cookies and similar technologies to enhance browsing, analyse site traffic, and personalise
          content. By clicking ‘Accept All’, you consent to our use of cookies.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => handle('accepted')}
            className="px-5 py-2.5 rounded-full bg-[#14100B] text-[#FAFAF7] text-[11px] tracking-[0.22em] uppercase hover:bg-[#2A241B] transition-colors"
          >
            Accept All
          </button>
          <button
            onClick={() => handle('rejected')}
            className="px-5 py-2.5 rounded-full border border-[#D7CFBF] text-[#14100B] text-[11px] tracking-[0.22em] uppercase hover:border-[#14100B] transition-colors"
          >
            Reject All
          </button>
          <button
            onClick={() => handle('managed')}
            className="px-5 py-2.5 text-[11px] tracking-[0.22em] uppercase text-[#14100B] hover:text-[#B8534A]"
          >
            Manage Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
